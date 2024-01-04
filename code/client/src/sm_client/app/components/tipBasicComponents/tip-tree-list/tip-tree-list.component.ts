import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { DxTreeListComponent } from 'devextreme-angular';
import { ShownEvent } from 'devextreme/ui/popup';
import { TipDxListHelper } from '../abstracts/tip-dx-list-helper';
import { TipGridDxTemplates } from '../grid/grid.component';
import { TipTreeListHelper } from './tip-tree-list-helper';
import { TipTreeListConfig } from './tip-tree-list.types';
import { Workbook } from 'exceljs';
import { exportTreeList } from './tip-tree-list-excelExporter';
import { saveAs } from 'file-saver';
@Component({
  selector: 'tip-tree-list',
  templateUrl: './tip-tree-list.component.html',
  styleUrls: ['./tip-tree-list.component.scss']
})
export class TipTreeListComponent implements OnInit {

  @Input() results: DxTreeListComponent["dataSource"];
  @Input() treeListConfig: TipTreeListConfig<any>;
  @Input() treeListContainer: string;
  @Input() stateGenericName: string;
  @Input() lang: any;
  @Input() treeHelper?: TipTreeListHelper;
  @Input() templates?: TipGridDxTemplates[];
  @ViewChild(DxTreeListComponent) treeListComponent: DxTreeListComponent;
  constructor() {}

  ngOnInit(): void {
    if(!this.treeListConfig) {
      this.treeListConfig = TipTreeListComponent.getTreeListDefaultConfig<any>()
    }
  }

  exportToExcel(excelReportName?: string): void {
    let filename = excelReportName ? excelReportName : "DataFile";
    const workbook = new Workbook();
    const worksheet = workbook.addWorksheet(filename);

    exportTreeList({
      component: this.treeListComponent.instance,
      worksheet,
    })
      .then(() => {
        workbook.xlsx
          .writeBuffer()
          .then((buffer) => {
            saveAs(new Blob([buffer], { type: 'application/octet-stream' }), filename + '.xlsx');
          })
          .catch(() => {});
      })
      .catch(() => {});
  }

  getTreeListInstance() {
    return this.treeListComponent.instance;
  }

  static getTreeListDefaultConfig<T>() {
    let gridDefaultConfig: TipTreeListConfig<T> = {
      "allowColumnReordering": true,
      "columns": [],
      "columnResizingMode": 'widget',
      "allowColumnResizing": true,
      "columnAutoWidth": true,
      "keyExpr": "keyId",
      "parentIdExpr": "parentId",
      "autoExpandAll": true,
      "showRowLines": true,
      "columnChooser": {
        "enabled": true,
        "height": 180,
        "width": 400,
        "mode": 'select',
        "emptyPanelText": 'A place to hide the columns'
      },
      "headerFilter": {
        "visible": true,
        "allowSearch": true
      },
      "sorting": {
        "mode": 'multiple'
      },
      "rowAlternationEnabled": true,
      "selection": {
        "mode": 'single'
      },
      "paging": {
        "enabled": false
      },
      "scrolling": {
        "mode": "virtual",
        "showScrollbar":   "always",
        "useNative":       false,
        "scrollByContent": true,
        "scrollByThumb":   true
      },
      "height": 500,
      "wordWrapEnabled": true,
      "onContentReady": (e) => {
        console.info('onContentReady super');
        let gridInstance = e.component;
        let columnChooserView = (e.component as any).getView("columnChooserView");
        if (!columnChooserView._popupContainer) {
          columnChooserView._initializePopupContainer();
          columnChooserView.render();
          columnChooserView._popupContainer.on("shown", (f: ShownEvent) => {
            console.info('colum chooser open event');
            // updateColumnChooserData(gridInstance);
            TipDxListHelper.initDragging(gridInstance, f.component.content());
          });
        } else {
          TipDxListHelper.initDragging(gridInstance, columnChooserView._popupContainer.content());
        }
      },
      "customizeColumns": (columns) => {
        columns.sort(function (column1, column2) {
          return column1.visibleIndex - column2.visibleIndex;
        });
        for (let i = 0; i < columns.length; i++) {
          (columns[i] as any).index = columns[i].visibleIndex;
        }
      },
    };
    return gridDefaultConfig;
  }

  static treeListDoubleClick ( e ) {
    var component = e.component;
    var idx = e.dataIndex;

    if ( !component.clickCount ) {
        component.clickCount = 1;
        component.clickIdx = idx;
    } else if ( component.clickIdx == idx ) {
        component.clickCount = component.clickCount + 1;
    } else {
        component.clickCount = 1;
        component.clickIdx = idx;
    }

    if ( component.clickCount == 1 ) {
        // Capture clicktime on first click
        component.clickTime = new Date().getTime();

        /* Set a timer to clear the click info if no second click occurs within the interval...
            should be just longer than your double click interval test */
        setTimeout( function () {
            component.clickTime = 0; component.clickCount = 0;
        }, 350 );
    } else if ( component.clickCount == 2 ) {
        // Check your click interval.
        if ( ( ( new Date().getTime() ) - component.clickTime ) < 300 ) {
            //Double click code
            component.clickCount = 0;
            component.clickTime = 0;
            return true;
        }

        // Reset your click info
        component.clickCount = 0;
        component.clickTime = 0;
    }
    return false;
}

}
