import { Component, EventEmitter, OnInit, Output, ViewChild, input } from "@angular/core";
import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { RiCommonCritQueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/riCommonCritQueryRequestDTO.model";
import { FindFormCommonCriteriaRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormCommonCriteriaRequestDTO.model";
import { FindFormIpCommonCriteriaRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormIpCommonCriteriaRequestDTO.model";
import { GtCommCritRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtCommCritRequestDTO.model";
import { RiCommCrit } from 'src/sm_client/app/common/dataservice/domain/riCommCrit.model';
import { AmCommCrit } from 'src/sm_client/app/common/dataservice/domain/amCommCrit.model';
import { GtCommCrit } from 'src/sm_client/app/common/dataservice/domain/gtCommCrit.model';
import { IpCommCrit } from 'src/sm_client/app/common/dataservice/domain/ipCommCrit.model';

@Component({
  selector: 'tip-common-criteria-find-form',
  templateUrl: './commonCriteriaFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormButtonRowComponent,
        FormsModule,
        FindFormComponent,
        FindFormGridComponent
    ]
})

export class CommonCriteriaFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<CommonCriteriaFindFormEvent>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<any> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;

    commonCriteriaMRUValues?: string[];
    moduleType?: string;
    addedColumns?: boolean;
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
	}

    ngOnInit(): void {
        this.prepareGridInfo();
        this.addedColumns = false;
        this.commonCriteriaMRUValues = this.angularDataService.getMRUList( "commonCriteriaMRU" );
    }

    prepareGridInfo() {
		let gridContainer = 'commonCriteriaFindFormGridContainer';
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
                "dataField": 'critCode',
                "caption":   this.lang()?.COMMON_CRITERIA_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   this.lang()?.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   this.lang()?.CRITERIA_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'classification',
                "caption":   this.lang()?.CLASSIFICATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   this.lang()?.SKILL_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang()?.BUSINESS_UNIT,
            }
    ];

        return columns;
    }

    queryFindFormData() {
        this.gridInfo.gridData = [];
        if (!this.moduleType) {
            return;
        }
        if (this.moduleType == "RI" ) {
            let params : RiCommonCritQueryRequestDTO = {
                "critCode":       this.findFormData.critCode,
                "critDesc":       this.findFormData.critDesc,
                "classification": this.findFormData.classification,
                "businessUnit":   this.userData.businessUnit
            };

            this.angularDataService.getRiCommonCriteriaList(params).subscribe(data => {
                if ( data.message ) {
                    this.showWarningMessage(data.message);
                } else {
                    this.gridInfo.gridData = data.riCommCritList;
                    this.findFormComponent.navigateToListTab();
                }
            } );
        } else if (this.moduleType == "AM" ) {
            let params : FindFormCommonCriteriaRequestDTO = {
                "critCode":     this.findFormData.critCode,
                "critDesc":     this.findFormData.critDesc,
                "businessUnit": this.userData.businessUnit
            };
            this.angularDataService.findCommonCriteriaAmList( params ).subscribe( data =>{
                if ( data.message ) {
                    this.showWarningMessage(data.message);
                } else {
                    this.gridInfo.gridData = data.commonCriteriaList;
                    this.findFormComponent.navigateToListTab();
                }
            } );
        } else if (this.moduleType == 'IP') {
            if ( this.findFormData.critCode ) {
                this.angularDataService.addMRUEntry( "commonCriteriaMRU", this.findFormData.critCode );
            }
            let params : FindFormIpCommonCriteriaRequestDTO = {
                "critCode":       this.findFormData.critCode,
                "critDesc":       this.findFormData.critDesc,
                "classification": this.findFormData.classification,
                "businessUnit":   this.userData.businessUnit
            };

            this.angularDataService.findCommonCriteriaIpList( params ).subscribe( data =>{
                if ( data.message ) {
                    this.showWarningMessage(data.message);
                } else {
                    this.gridInfo.gridData = data.commonCriteriaList;
                    this.findFormComponent.navigateToListTab();
                }
            } );
        } else {
            if ( this.findFormData.critCode ) {
                this.angularDataService.addMRUEntry( "commonCriteriaMRU", this.findFormData.critCode );
            }
            let params : GtCommCritRequestDTO = {
                "critCode":       this.findFormData.critCode,
                "critDesc":       this.findFormData.critDesc,
                "classification": this.findFormData.classification,
                "businessUnit":   this.userData.businessUnit
            };

            this.angularDataService.findCommonCriteriaList( params ).subscribe( data =>{
                if ( data.message ) {
                    this.showWarningMessage(data.message);
                } else {
                    this.gridInfo.gridData = data.gtCommCritList;
                    this.findFormComponent.navigateToListTab();
                }
            } );
        }
    }

    showWarningMessage(message) {
        let warningMessage = this.lang()?.[message] ? this.lang()?.[message] : message;
        this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
    }

    clickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    clickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(moduleType?: string, multiSelect?: boolean) {
        this.moduleType = moduleType ? moduleType : null;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

type FindFormDataType = {
    critCode?: string;
    critDesc?: string;
    classification?: string;
}

export type CommonCriteriaFindFormEvent = RiCommCrit[] | AmCommCrit[] | IpCommCrit[] | GtCommCrit[];// Missing CommonModule export
