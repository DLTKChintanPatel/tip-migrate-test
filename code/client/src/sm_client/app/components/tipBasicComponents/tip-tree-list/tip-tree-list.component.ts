import { Component, Input, OnInit, OnChanges, SimpleChanges, ViewChild, input } from "@angular/core";
import { DxTreeListComponent } from 'devextreme-angular';
import { ShownEvent } from 'devextreme/ui/popup';
import { TipDxListHelper } from '../abstracts/tip-dx-list-helper';
import { TipGridDxTemplates } from '../grid/grid.component';
import { TipTreeListHelper } from './tip-tree-list-helper';
import { TipTreeListConfig } from './tip-tree-list.types';
import { Workbook } from 'exceljs';
import { exportTreeList } from './tip-tree-list-excelExporter';
import { saveAs } from 'file-saver';
import { off, on } from 'devextreme/events';
import { TipListCommonConfigComponent } from '../tip-list-common-config/tip-list-common-config.component';
import { CommonModule } from '@angular/common';
import { DxTreeListModule } from 'devextreme-angular/ui/tree-list';
@Component({
  selector: 'tip-tree-list',
  templateUrl: './tip-tree-list.component.html',
  styleUrls: ['./tip-tree-list.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    DxTreeListModule,
    TipListCommonConfigComponent
  ]
})
export class TipTreeListComponent implements OnInit, OnChanges {

  @Input() results: DxTreeListComponent["dataSource"];
  @Input() treeListConfig: TipTreeListConfig<any>;
  @Input() treeListContainer: string;
  @Input() stateGenericName: string;
  @Input() refreshDataSource: number;
  lang = input<any>();
  @Input() treeHelper?: TipTreeListHelper;
  @Input() templates?: TipGridDxTemplates[];
  @ViewChild(DxTreeListComponent) treeListComponent: DxTreeListComponent;
  constructor() {}

  ngOnInit(): void {
    if(!this.treeListConfig) {
      this.treeListConfig = TipTreeListComponent.getTreeListDefaultConfig<any>()
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['refreshDataSource'] && !changes['refreshDataSource'].firstChange && this.treeListComponent) {
      const instance = this.treeListComponent.instance;
      if (instance) {
        instance.refresh();
      }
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
        "height": 550,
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
        "mode": "standard",
        "showScrollbar":   "always",
        "useNative":       false,
        "scrollByContent": true,
        "scrollByThumb":   true
      },
      "height": 500,
      "wordWrapEnabled": true,
      "onContentReady": (e) => {
        console.info('onContentReady super');
        
        let headers = e.element.querySelectorAll(".dx-header-row > td");
        headers.forEach((element) => {
          off(element, "dxdrag", dragHandler);
          on(element, "dxdrag", { component: e.component }, dragHandler);
        });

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

  trackByIndex = (i: number) => i;
}

// https://supportcenter.devexpress.com/ticket/details/t921393/treelist-reorder-columns-using-drag-and-drop-does-scroll-the-grid-horizontally
let timerId;
function dragHandler(e) {
    let component = e.data.component;
    let header = component.element().querySelectorAll(".dx-treelist-headers");
    let headerContent = header[0].querySelectorAll(
      ".dx-treelist-content:not(.dx-treelist-content-fixed)"
    )[0];

    let headerContentWidth = parseFloat(
      getComputedStyle(headerContent, null).width.replace("px", "")
    );

    let boundingClientRect = getBoundingRect(headerContent);
    clearInterval(timerId);
    if (e.pageX > boundingClientRect.right) {
      scrollTo(component, headerContentWidth);
    } else if (e.pageX < boundingClientRect.left) {
      scrollTo(component, 0);
    }
  }

function getBoundingRect(headerContent) {
    let transparentCell = headerContent.parentNode;
    let boundingElement = transparentCell.length
      ? transparentCell[0]
      : headerContent;

    return boundingElement.getBoundingClientRect();
  }

function scrollTo(component, diff) {
      let scrollable = component.getScrollable(),
      scrollLeft = scrollable.scrollLeft(),
      scrollWidth = scrollable.scrollWidth(),
      separator = component
        .element()
        .querySelectorAll(".dx-treelist-columns-separator")[0],
      step = diff === 0 ? -10 : 10;
    if (separator !== undefined)
      separator.classList.add("dx-treelist-columns-separator-transparent");

    timerId = setInterval(() => {
      let elems = document.getElementsByClassName("dx-treelist-drag-header")[0];

      if (
        scrollWidth - scrollLeft === diff ||
        getComputedStyle(elems).visibility === "hidden"
      ) {
        clearInterval(timerId);
      } else {
        scrollLeft += step;

        let dragOptions = component.getView("draggingHeaderView")._dragOptions;

        if (dragOptions) {
          dragOptions.pointsByTarget = null;
        }

        component.getController("draggingHeader").hideSeparators();

        setTimeout(() => {
            scrollable.scrollTo({ left: scrollLeft });
        })
      }
    });
  }
