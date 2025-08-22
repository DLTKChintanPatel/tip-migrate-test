import { AfterViewInit, Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { DxChartComponent, DxPivotGridComponent } from 'devextreme-angular';
import PivotGridDataSource from 'devextreme/ui/pivot_grid/data_source';
import { hideModal, showModal } from '../../../utils/htmlComponentUtils';
import { TipPivotGridHelper } from './tip-pivot-grid-helper';
import { TipPivotGridConfig } from './tip-pivot-grid.types';
import { TipListCommonConfigComponent } from '../tip-list-common-config/tip-list-common-config.component';
import { CommonModule } from '@angular/common';
import { DxButtonModule } from 'devextreme-angular';
import { DxSelectBoxModule } from 'devextreme-angular';
import { DxPivotGridModule } from 'devextreme-angular';
import { DxChartModule } from 'devextreme-angular';
import { DxButtonModule } from 'devextreme-angular/ui/button';
import { DxSelectBoxModule } from 'devextreme-angular/ui/select-box';
import { DxPivotGridModule } from 'devextreme-angular/ui/pivot-grid';

@Component({
  selector: 'tip-pivot-grid',
  templateUrl: './tip-pivot-grid.component.html',
  styleUrls: ['./tip-pivot-grid.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    DxButtonModule,
    DxSelectBoxModule,
    DxPivotGridModule,
    DxChartModule,
    TipListCommonConfigComponent
  ]
})
export class TipPivotGridComponent implements OnInit, AfterViewInit {

  @Input() pivotGridContainer: string;
  @Input() pivotGridConfig: TipPivotGridConfig = {};
  @Input() stateGenericName: string;
  @Input() pivotGridHelper: TipPivotGridHelper;
  @Input() results: PivotGridDataSource;
  @Input() lang: any;

  types = ["Bar", "Line", "Area"];
  currentType = this.types[0];

  @ViewChild('pivotGridModal') pivotGridModal: ElementRef;
  @ViewChild(DxPivotGridComponent, { static: false }) pivotGrid: DxPivotGridComponent;

  @ViewChild(DxChartComponent, { static: false }) chart: DxChartComponent;

  constructor() { }

  ngOnInit(): void {
  }

  ngAfterViewInit(): void {
    this.pivotGrid.instance.bindChart(this.chart.instance, {});
  }

  public getPivotInstance() {
    return this.pivotGrid.instance;
  }

  static defaultPivotGridConfig(): TipPivotGridConfig {
    return {
      "onContentReady": function (e) {
        console.log('onContentReady');
        let baseComponentHeight = $("#pivotGridDiv").height();
        let rowCount = $(e.element).find(".dx-pivotgrid-vertical-headers").find("table")[0].rows.length;
        let heightBasedOnRowCount = (((rowCount == 0) ? (rowCount + 3) : rowCount + 2) * 40);
        if (heightBasedOnRowCount >= baseComponentHeight) {
            e.component.option("height", baseComponentHeight);
        } else {
            e.component.option("height", 'auto');
        }
      },
      "allowSortingBySummary": true,
      "allowFiltering": true,
      "showBorders": true,
      "showColumnGrandTotals": false,
      "showRowGrandTotals": false,
      "showRowTotals": false,
      "showColumnTotals": false,
    }
  }

  static makePivotGridDataSource(data: any[], columns: any[]) {
    return new PivotGridDataSource({
      fields: columns,
      store: data
    });
  }

  showPivotGrid() {
    showModal(this.pivotGridModal.nativeElement)
    setTimeout(() => {
      this.chart.instance.render()
    }, 10);
  }

  hidePivotGrid() {
    hideModal(this.pivotGridModal.nativeElement)
  }

}
