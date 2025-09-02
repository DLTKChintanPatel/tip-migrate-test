import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { Component, EventEmitter, Input, OnInit, Output, ViewChild, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { SkillPersonnelDataDTO } from 'src/sm_client/app/common/dataservice/dto/skillPersonnelDataDTO.model';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import moment from 'moment';
import { FindFormTextAttachmentComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormTextAttachment/findFormTextAttachment.component';
import { TipTwoPaneFormComponent } from 'src/sm_client/app/components/common/tipTwoPaneForm/tipTwoPaneForm.component';

@Component({
  selector: 'tip-skill-personnel-find-form',
  templateUrl: './skillPersonnelFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormButtonRowComponent,        
        FormsModule,
        FindFormTextAttachmentComponent,
        TipTwoPaneFormComponent,
        FindFormGridComponent
    ]
})

export class SkillPersonnelFindFormComponent implements OnInit {
	@Input() lang: any;
    @Input() skillLevel: string;
    @Input() businessUnit: string;
    @Input() operationType: string;
    @Output() onOkClicked= new EventEmitter<any[]>();
    multiSelect: boolean = false;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<SkillPersonnelDataDTO> = {};
    @ViewChild('findFormElement', { static: false }) findFormElement: ElementRef;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    isFromSfeDashboard: boolean;
    skillParams: any;
    
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
	}

    ngOnInit(): void {
        this.prepareGridInfo();
    }

    prepareGridInfo() {
		let gridContainer = 'skillPersonnelFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.clickOK.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'loginId',
                "caption":   this.lang.LOGINID,
                "cellTemplate": (container, options) => {
                    $(container).append(options.data.loginId);
                    if (this.skillParams.isFromSfeDashboard && this.isSkillExpired(options.data.dateSkillExpires)) {
                        $(container).addClass('tip-red-background');
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   this.lang.SKILL_LEVEL,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang.BUSINESS_UNIT,
            },
            {
                "alignment": 'center',
                "dataField": 'rstatus',
                "caption":   this.lang.RSTATUS,
            },
            {
                "alignment": 'center',
                "dataField": 'dateSkillObtained',
                "caption":   this.lang.DATE_SKILL_OBTAINED,
            },
            {
                "alignment": 'center',
                "dataField": 'dateSkillExpires',
                "caption":   this.lang.DATE_SKILL_EXPIRED,
            },
            {
                "alignment": 'center',
                "dataField": 'dateExtended',
                "caption":   this.lang.DATE_SKILL_EXTENDED,
            }

        ];

        return columns;
    }

    queryFindFormData() {

        this.gridInfo.gridData = [];
       
        let params = {
            "skillLevelList": this.skillParams.skillLevelList,
            "businessUnit":   this.skillParams.businessUnit,
            "operationType":  this.skillParams.operationType,
            "supervisor":     this.skillParams.supervisor
        };

        this.angularDataService.findSkillPersonnelList(params).subscribe(data =>{
            if (data.message) {
                let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.skillPersonnelList;
                ($(this.findFormElement.nativeElement) as any).modal('show');
            }
        });
    }

    isSkillExpired(dateSkillExpires) {
        let currentDate = moment();
        return moment(dateSkillExpires).isBefore(currentDate);
    }
    clickOK() {
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
        this.hideFindForm();
    }

    clickCancel() {
        this.hideFindForm();
    }

    clearFields() {
        this.gridInfo.gridData = [];
    }

    showFindForm(multiSelect?: boolean, params?: any) {
        this.multiSelect = multiSelect ? multiSelect : false;
        this.skillParams = params;
        this.queryFindFormData();
	}

	hideFindForm() {
		($(this.findFormElement.nativeElement) as any).modal('hide');
	}

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

