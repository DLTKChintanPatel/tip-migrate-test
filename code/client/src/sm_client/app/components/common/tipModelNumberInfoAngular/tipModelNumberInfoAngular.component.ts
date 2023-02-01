import { AfterViewInit, Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import lodash from 'lodash';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { TipGridColumn } from '../../tipBasicComponents/grid/grid.types';

@Component({
  selector: 'tip-model-number-info-angular',
  templateUrl: './tipModelNumberInfoAngular.html',
})
export class TipModelNumberInfoAngularComponent implements OnInit, AfterViewInit {
  @Input() lang: any; 
  @ViewChild('modelNumberInfoModal', { static: false }) modelNumberInfoModal: ElementRef;
  dataService: DataService;
  angularDataService: AngularDataService;
  messageDialogBoxService: MessageDialogBoxService;
  userData: any;
  vari: any[];
  loginIdListGridConfig: any;
  loginIdListGridContainer: string;
  modelNumberInfo: any;

  constructor(dataService: DataService) { 
    this.dataService = dataService;
    this.userData = dataService.getUser().getUserData();
    this.vari = this.dataService.languageObject;
    this.loginIdListGridConfig = this.getLoginIdListGridConfig(this.vari);
    this.loginIdListGridContainer = "loginIdListGridContainer";
    this.modelNumberInfo = {};
  }

  ngOnInit(): void {
  }

  ngAfterViewInit(): void {
			($(this.modelNumberInfoModal.nativeElement).find('.modal-content') as any).resizable({ "minWidth": 400, "handles": 'e' });
			($(this.modelNumberInfoModal.nativeElement).find('.modal-content') as any).draggable({ "handle": '.modal-header' });
      $(this.modelNumberInfoModal.nativeElement).on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
      $(this.modelNumberInfoModal.nativeElement).on('shown.bs.modal', function () {
          $(document).off('focusin.modal');
      });
  }

  getLoginIdListGridConfig(vari: any[]) {
    let gridConfig = GridComponent.getGridDefaultConfig(this.loginIdListGridContainer);
    gridConfig.columns = this.getLoginIdListGridColumns(vari[0]);
    gridConfig.columnAutoWidth = true;
    gridConfig.editing = {
        "mode": 'row'
    };
    gridConfig.height = 300;
    return gridConfig;
  }

  getLoginIdListGridColumns(lang: Map<string, string>) {
    let column: Array<TipGridColumn> = [
      {
          "alignment": "center",
          "dataField": 'loginid',
          "caption":   lang['LOGIN_ID']
      },
      {
          "alignment": "center",
          "dataField": 'firstname',
          "caption":   lang['FIRST_NAME']
      },
      {
          "alignment": "center",
          "dataField": 'lastname',
          "caption":   lang['LAST_NAME']
      },
      {
          "alignment": "center",
          "dataField": 'email',
          "caption":   lang['EMAIL_ADDRESS']
      },
      {
          "alignment": "center",
          "dataField": 'phone',
          "caption":   lang['PHONE_NUMBER']
      }
    ];
    return column;
  }

  showModelNumberInfoForm(data: any) {
    this.modelNumberInfo = lodash.cloneDeep(data);
    ($(this.modelNumberInfoModal.nativeElement) as any).modal('show');
  }

}
