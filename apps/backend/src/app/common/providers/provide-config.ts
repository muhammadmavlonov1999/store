import {ConfigModule} from "@nestjs/config";
import configuration from "../configs/config";

export function provideConfig() {
  return ConfigModule.forRoot({
    load: [configuration],
    validate: () => {
      const config = configuration();
      const recursiveCheck = (res, obj, parent) => {
        Object.entries(obj).forEach(([key, val]) => {
          if (typeof val === 'object') {
            const parentClone = [...parent, key];
            recursiveCheck(res, val, parentClone);
          } else if (val === '' || val === undefined) {
            res.push([...parent, key].join('.'));
          }
        });
        return res;
      };
      const emptyVals = recursiveCheck([], config, []);
      if (emptyVals.length > 0) {
        const errorMessage = 'Env variables is empty in config - ' + emptyVals.join(', ');
        throw new Error(errorMessage);
      }
      return configuration();
    },
  })
}
