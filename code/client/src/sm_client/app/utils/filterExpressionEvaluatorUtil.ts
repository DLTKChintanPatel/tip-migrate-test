    export function convertPartialDisplayValueToDbValues(filterValue: string, operation: string, lang: any, statusMappings:any): string[] {

        const matchingValues: string[] = [];
        const lowerFilterValue = filterValue.toLowerCase();

        statusMappings.forEach(mapping => {
            const lowerDisplayValue = mapping.display.toLowerCase();
            let matches = false;

            switch (operation) {
                case 'contains':
                    matches = lowerDisplayValue.includes(lowerFilterValue);
                    break;
                case 'notcontains':
                    matches = lowerDisplayValue.includes(lowerFilterValue);
                    break;
                case 'startswith':
                    matches = lowerDisplayValue.startsWith(lowerFilterValue);
                    break;
                case 'endswith':
                    matches = lowerDisplayValue.endsWith(lowerFilterValue);
                    break;
                default:
                    matches = mapping.display === filterValue;
            }

            if (matches) {
                matchingValues.push(mapping.db);
            }
            else{
                matchingValues.push("");
            }
        });

        return matchingValues;
    }

  export function createMultiValueFilterExpression(dataField: string, operation: string, dbValues: string[]): any {
      if (dbValues.length === 0) {
          return [dataField, "=", ""];
      }

      if (dbValues.length === 1) {
          const finalOperation = operation === 'notcontains' ? '<>' : '=';
          return [dataField, finalOperation, dbValues[0]];
      }

      // Multiple matches - build OR/AND expressions manually
      if (operation === 'notcontains') {
          // For notcontains, none of the values should match (AND logic)
          // Build: field <> value1 AND field <> value2 AND field <> value3
          let result: any = [dataField, '<>', dbValues[0]];
          for (let i = 1; i < dbValues.length; i++) {
              result = [result, 'and', [dataField, '<>', dbValues[i]]];
          }
          return result;
      } else {
          // For contains/startswith/endswith, any of the values can match (OR logic)
          // Build: field = value1 OR field = value2 OR field = value3
          let result: any = [dataField, '=', dbValues[0]];
          for (let i = 1; i < dbValues.length; i++) {
              result = [result, 'or', [dataField, '=', dbValues[i]]];
          }
          return result;
      }
  }