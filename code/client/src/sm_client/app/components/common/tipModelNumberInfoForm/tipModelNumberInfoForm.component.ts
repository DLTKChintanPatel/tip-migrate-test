import { AfterViewInit, Component, ElementRef, OnInit, ViewChild, input } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as lodash from 'lodash';
import { ModelNumberInfoResponseDTO } from 'src/sm_client/app/common/dataservice/dto/modelNumberInfoResponseDTO.model';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Component({
  selector: 'tip-model-number-info-form',
  templateUrl: './tipModelNumberInfoForm.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ]
})
export class TipModelNumberInfoFormComponent implements OnInit, AfterViewInit {
  lang = input<any>(); 
  @ViewChild('modelNumberInfoModal', { static: false }) modelNumberInfoModal: ElementRef;
  loginIdListGridConfig: any;
  loginIdListGridContainer: string;
  modelNumberInfo: ModelNumberInfoResponseDTO;

  constructor() { 
    this.loginIdListGridContainer = "loginIdListGridContainer";
    this.modelNumberInfo = {};
  }

  ngOnInit(): void {
    this.loginIdListGridConfig = this.getLoginIdListGridConfig();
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

  getLoginIdListGridConfig() {
    let gridConfig = GridComponent.getGridDefaultConfig(this.loginIdListGridContainer);
    gridConfig.columns = this.getLoginIdListGridColumns();
    gridConfig.columnAutoWidth = true;
    gridConfig.editing = {
        "mode": 'row'
    };
    gridConfig.height = 300;
    return gridConfig;
  }

  getLoginIdListGridColumns() {
    let column: Array<TipGridColumn> = [
      {
          "alignment": "center",
          "dataField": 'loginid',
          "caption": this.lang()?.['LOGIN_ID']
      },
      {
          "alignment": "center",
          "dataField": 'firstname',
          "caption": this.lang()?.['FIRST_NAME']
      },
      {
          "alignment": "center",
          "dataField": 'lastname',
          "caption": this.lang()?.['LAST_NAME']
      },
      {
          "alignment": "center",
          "dataField": 'email',
          "caption": this.lang()?.['EMAIL_ADDRESS']
      },
      {
          "alignment": "center",
          "dataField": 'phone',
          "caption": this.lang()?.['PHONE_NUMBER']
      }
    ];
    return column;
  }

  showModelNumberInfoForm(data: ModelNumberInfoResponseDTO) {
    this.modelNumberInfo = lodash.cloneDeep(data);
    ($(this.modelNumberInfoModal.nativeElement) as any).modal('show');
  }

}
