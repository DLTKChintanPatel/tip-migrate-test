import TreeList, { Column, DataStructure } from 'devextreme/ui/tree_list';
import {
  Cell,
  CellValue,
  Column as ExcelColumn,
  Row,
  Worksheet,
} from 'exceljs';
import { isNullOrEmptyString, isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';


const MIN_COLUMN_WIDTH = 10;
const PIXELS_PER_INDENT = 40;
const PIXELS_PER_EXCEL_WIDTH_UNIT = 8;
const CELL_PADDING = 2;

interface TreeListExcelProps {
  component: TreeList;
  worksheet: Worksheet;
}

class TreeListHelpers {
  private readonly component: TreeList;

  private readonly worksheet: Worksheet;

  private readonly columns: Column[];

  private readonly dateColumns: Column[];

  private readonly lookupColumns: Column[];

  private readonly rootValue: any;

  private readonly parentIdExpr: string;

  private readonly keyExpr: string;

  private readonly dataStructure: DataStructure;

  depthMap : Map<number, number>;

  constructor(component: TreeList, worksheet: Worksheet) {
    this.component = component;
    this.worksheet = worksheet;
    this.columns = this.component.getVisibleColumns();
    this.dateColumns = this.columns.filter(
      (column) => column.dataType === 'date' || column.dataType === 'datetime',
    );
    this.lookupColumns = this.columns.filter(
      (column) => column.lookup !== undefined,
    );
    this.depthMap = new Map<number, number>();
    this.rootValue = this.component.option('rootValue');
    this.parentIdExpr = this.component.option('parentIdExpr') as string;
    this.keyExpr = (this.component.option('keyExpr')
      ?? this.component.getDataSource().key()) as string;
    this.dataStructure = this.component.option(
      'dataStructure',
    ) as DataStructure;

    // bug: check ExcelJS's GitHub issues #1352 & #2218
    const properties: any = this.worksheet.properties;
    properties.outlineProperties = {
      summaryBelow: false,
      summaryRight: false,
    };
  }

  public getData(): Promise<any[]> {
    return this.component
      .getDataSource()
      .store()
      .load()
      .then((result: any[]) => this.processData(result));
  }

  private processData(data: any[]): any[] {
    let rows = data;
    if (this.dataStructure === 'plain') rows = this.convertToHierarchical(rows);
    return this.depthDecorator(rows);
  }

  private depthDecorator(
    data: any[] | any[],
    depth = 1, // started from depth 1
  ): any[] {
    const result: any[] = [];

    data.forEach((node: any | any) => {
      result.push({
        ...node,
        depth,
        items: this.depthDecorator(
          'items' in node ? node.items : [],
          depth + 1,
        ),
      });
    });

    return result;
  }

  private convertToHierarchical(
    data: any[] | any[],
    id = this.rootValue,
  ): any[] {
    const result: any[] = [];
    const roots: (any | any)[] = [];

    data.forEach((node) => {
      if (node[this.parentIdExpr] === id) roots.push(node);
    });

    roots.forEach((node) => {
      result.push({
        ...node,
        items: this.convertToHierarchical(data, node[this.keyExpr]),
        depth: 0,
      });
    });

    return result;
  }

  private exportRows(rows: any[]): void {
    rows.forEach((row: any) => {
      this.exportRow(row);

      if (this.hasChildren(row)) {
        this.exportRows(row.items as any[]);
      }
    });
  }

  private exportRow(row: any): void {
    this.formatDates(row);
    this.assignLookupText(row);

    const insertedRow : any = this.worksheet.addRow(row);
    if (!isNullOrEmptyString(row.backgroundColor)) {
      insertedRow.style.backgroundColor = row.backgroundColor;
    } else {
      if (!isNullOrEmptyString(row.serialNumber) && row.serialNumber === 'NONCONFORM' && !isNullOrEmptyString(row.ncnumber)) {
        if (!isNullOrEmptyString(row.ncStatus)) {
          row.ncStatus === 'CLS' ? insertedRow.style.backgroundColor = '33ff33' : insertedRow.style.backgroundColor = 'ff3333';
        }
      }
    }
    if (!isNullOrEmptyString(row.textColor)) {
      insertedRow.style.textColor = row.textColor;
    }
    if (!isNullOrUndefined(row.cellToColorMap)) {
      insertedRow.cellToColorMap = row.cellToColorMap;
    }
    insertedRow.outlineLevel = row.depth;
    this.worksheet.getRow(insertedRow.number).eachCell((cell, colNumber) => {
      let cellIndent = row.depth;
      cell.alignment = {
           //indent: cellIndent, // For 4 spaces
           vertical: 'top', horizontal: 'left'
      }
      this.depthMap.set(insertedRow.number, cellIndent);
    });
  }

  private formatDates(row: any): void {
    this.dateColumns.forEach((column) => {
      if (column.dataField !== undefined) {
        const dateValue: any = row[column.dataField];
        if (!isNullOrUndefined(dateValue) && !isNullOrEmptyString(dateValue)) {
          row[column.dataField] = new Date(dateValue);
        } else {
          row[column.dataField] = null;
        }
      }
    });
  }

  private assignLookupText(row: any): void {
    this.lookupColumns.forEach((column) => {
      if (column.dataField && column.lookup?.calculateCellValue) {
        row[column.dataField] = column.lookup.calculateCellValue(
          row[column.dataField],
        );
      }
    });
  }

  private generateColumns(): void {
    this.worksheet.columns = this.columns.map(
      ({ caption, dataField }: Column) => ({
        header: caption,
        key: dataField,
      }),
    );
  }

  private hasChildren(row: any): boolean {
    return row.items && row.items.length > 0;
  }

  private autoFitColumnsWidth(): void {
    this.worksheet.columns.forEach((column: Partial<ExcelColumn>) => {
      let maxLength: number = MIN_COLUMN_WIDTH;
      if (column.eachCell !== undefined) {
        column.eachCell((cell: Cell) => {
          if (cell.value === null || cell.value === undefined) return;
          let valueLength = this.getValueLength(cell.value);

          if (valueLength > maxLength) {
            maxLength = valueLength;
          }
        });
      }
      column.width = maxLength + CELL_PADDING;
    });
  }

  private getValueLength(value: CellValue): number {
    let length = 0;

    if (
      typeof value === 'string'
      || typeof value === 'number'
      || typeof value === 'boolean'
    ) {
      length = value.toString().length;
    }

    if (value instanceof Date) {
      length = value.toLocaleDateString().length;
    }

    return length;
  }

  applyConditionalFormattingOnRows() {
    this.worksheet.eachRow((row, rowNumber) => {
      let rowElement : any = row;
      let backgroundColor = rowElement.style.backgroundColor;
      let textColor = rowElement.style.textColor;
      if (!isNullOrEmptyString(backgroundColor) && backgroundColor.includes('#')) {
        backgroundColor = backgroundColor.substring(1);
      }
      if (!isNullOrEmptyString(textColor) && textColor.includes('#')) {
        textColor = textColor.substring(1);
      }
      console.log('Row ' + rowNumber + ' = ' + JSON.stringify(row.values));
      if (rowNumber > 1) {
        if (!isNullOrEmptyString(backgroundColor) && !isNullOrEmptyString(textColor)) {
          row.fill = {
            type: 'pattern',
            pattern:'solid',
            fgColor: { argb: backgroundColor },
          }
          row.eachCell( (cell, colNumber) => {
            if(cell.value) {
              row.getCell(colNumber).font = {color: {argb: textColor}};
            }   
        });
        } else if (!isNullOrEmptyString(backgroundColor)) {
          row.fill = {
            type: 'pattern',
            pattern:'solid',
            fgColor: { argb: backgroundColor },
          }
        } else if (!isNullOrEmptyString(textColor)) {
          if (rowNumber % 2) {
            row.fill = {
              type: 'pattern',
              pattern:'solid',
              fgColor: { argb: 'ddebf7' },
            }
          } else {
            row.fill = {
              type: 'pattern',
              pattern:'solid',
              fgColor: { argb: 'bdd7ee' },
            }
          }
          row.eachCell( (cell, colNumber) => {
            if(cell.value) {
              row.getCell(colNumber).font = {color: {argb: textColor}};
            }   
        });
        } else if (rowNumber % 2) {
          row.fill = {
            type: 'pattern',
            pattern:'solid',
            fgColor: { argb: 'ddebf7' },
          }
        } else {
          row.fill = {
            type: 'pattern',
            pattern:'solid',
            fgColor: { argb: 'bdd7ee' },
          }
        }
      }
    });
  }

  applyConditionalFormattingOnCells() {
    this.worksheet.eachRow((row, rowNumber) => {
      let rowElement : any = row;
      if (rowNumber > 1 && !isNullOrUndefined(rowElement.cellToColorMap)) {
        for (let [key, value] of rowElement.cellToColorMap) {
          let cellElement = row.getCell(key);
          if (!isNullOrUndefined(cellElement)) {
            cellElement.fill = {
              type: 'pattern',
              pattern:'solid',
              fgColor:{argb:value}
            };
          }
        }
      }
    });
  }

  addIndentColumn() {
    this.worksheet.spliceColumns(1, 0, ['Indentation Level']);
    let colMaxWidth = 20;
    this.worksheet.getColumn(1).eachCell({ includeEmpty: true }, (cell, rowNumber) => {
        let rowDepth = this.depthMap.get(rowNumber) * 2;
        let indentationNumber = this.depthMap.get(rowNumber);
        cell.alignment = {
          indent: rowDepth,
          vertical: 'top', horizontal: 'left'
        }
        if (rowNumber > 1) {
          cell.value = indentationNumber;
        }
        let valueLength = this.getValueLength(cell.value);
        if (rowDepth + valueLength > colMaxWidth) {
          colMaxWidth = rowDepth + valueLength;
        }
    });
    this.worksheet.getColumn(1).width = colMaxWidth + 4;
  }

  public export(): Promise<void> {
    this.component.beginCustomLoading('Exporting to Excel...');

    return this.getData().then((rows: any[]) => {
      this.generateColumns();
      this.exportRows(rows);
      this.autoFitColumnsWidth();
      this.applyConditionalFormattingOnRows();
      this.applyConditionalFormattingOnCells();
      this.addIndentColumn();
      this.component.endCustomLoading();
    });
  }
}

function exportTreeList({
  component,
  worksheet,
}: TreeListExcelProps): Promise<void> {
  const helpers = new TreeListHelpers(component, worksheet);
  return helpers.export();
}

export { exportTreeList };