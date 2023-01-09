import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import lodash from "lodash";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { triStateCheckBoxToggled } from "src/sm_client/app/utils/dxUtils/dxCheckboxUtils";
import { CommonCriteriaFindFormComponent } from "../../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.component";
import { CriteriaClassCodeFindFormComponent } from "../../../common/findFormAngular/criteriaClassCodeFindForm/criteriaClassCodeFindForm.component";
import { DefectLocationFindFormComponent } from "../../../common/findFormAngular/defectLocationFindForm/defectLocationFindForm.component";
import { LoginIdFindFormComponent } from "../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { SkillLevelFindFormComponent } from "../../../common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component";
import { IpCommonCriteriaDomain } from "../ipCommonCriteria.domain";
import { IpCommonCriteriaService } from "../ipCommonCriteria.service";
import { IpCommonCriteriaController } from "../ipCommonCriteriaController";
import { IpCommonCriteriaQueryService } from "./ipCommonCriteriaQuery.service";




@Component({
	selector: 'ip-common-criteria-query',
    templateUrl: './ipCommonCriteriaQuery.html'
  })
export class IpCommonCriteriaQuery extends IpCommonCriteriaController implements OnInit, OnDestroy {

    skillLevelMRUValues: string[];
    defectLocationMRUValues: string[];
    ipCommonCriteriaDomain: IpCommonCriteriaDomain;
    ipCommonCriteriaQueryService: IpCommonCriteriaQueryService;
    critStatusArray: string[];
    accountabilityArray: string[];
    fieldToUpdate: string;

    @ViewChild(DefectLocationFindFormComponent) defectLocationFindFormComponent: DefectLocationFindFormComponent;
    @ViewChild(SkillLevelFindFormComponent) skillLevelFindFormComponent: SkillLevelFindFormComponent;
    @ViewChild(CommonCriteriaFindFormComponent) commonCriteriaFindFormComponent: CommonCriteriaFindFormComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;
    @ViewChild(CriteriaClassCodeFindFormComponent) criteriaClassCodeFindFormComponent: CriteriaClassCodeFindFormComponent;

    constructor(ipCommonCriteriaQueryService: IpCommonCriteriaQueryService, dataService: DataService,
        uiRouter: UIRouter, ipCommonCriteriaDomain: IpCommonCriteriaDomain, tipSharedService: TipSharedService, ipCommonCriteriaService: IpCommonCriteriaService) {
        super("ipCommonCriteriaQuery", dataService, uiRouter, ipCommonCriteriaDomain, tipSharedService, ipCommonCriteriaService); 

        this.ipCommonCriteriaDomain = ipCommonCriteriaDomain;
        this.ipCommonCriteriaQueryService = ipCommonCriteriaQueryService;
        this.skillLevelMRUValues = this.dataService.getMRUList( "skillLevelMRU" );
        this.defectLocationMRUValues = this.dataService.getMRUList( "defectLocationMRU" );
        this.updateButtons();
        this.ipCommonCriteriaDomain.saveDataDisable = true;
        this.critStatusArray = [ "", "N", "W", "A" ];
        this.accountabilityArray = [ "", "C", "P", "F", "A" ];
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryOk () {
        if ( this.ipCommonCriteriaDomain.query.skillLevel ) {
            this.dataService.addMRUEntry( "skillLevelMRU", this.ipCommonCriteriaDomain.query.skillLevel );
        }
        if ( this.ipCommonCriteriaDomain.query.defectLocation ) {
            this.dataService.addMRUEntry( "defectLocationMRU", this.ipCommonCriteriaDomain.query.defectLocation );
        }
        let params = {
            "businessUnit":          this.userData.businessUnit,
            "critCode":              this.ipCommonCriteriaDomain.query.critCode,
            "skillLevel":            this.ipCommonCriteriaDomain.query.skillLevel,
            "accountabilityType":    this.ipCommonCriteriaDomain.query.accountabilityType,
            "defectLocation":        this.ipCommonCriteriaDomain.query.defectLocation,
            "referenceLocation":     this.ipCommonCriteriaDomain.query.referenceLocation,
            "critDate":              this.ipCommonCriteriaDomain.query.critDate ? dateToFrmtDate( this.ipCommonCriteriaDomain.query.critDate ) : null,
            "whoModified":           this.ipCommonCriteriaDomain.query.whoModified,
            "critStatus":            this.ipCommonCriteriaDomain.query.critStatus,
            "requireRevision":       this.ipCommonCriteriaDomain.query.revisionRequired,
            "approvedBy":            this.ipCommonCriteriaDomain.query.approvedBy,
            "completedBy":           this.ipCommonCriteriaDomain.query.completedBy,
            "critDesc":              this.ipCommonCriteriaDomain.query.critDesc,
            "classification":        this.ipCommonCriteriaDomain.query.classification,
            "prvntIfPriorCritIncmp": this.ipCommonCriteriaDomain.query.prvntIfPriorCritIncmp == true ? "T" : (this.ipCommonCriteriaDomain.query.prvntIfPriorCritIncmp == false ? 'F' : this.ipCommonCriteriaDomain.query.prvntIfPriorCritIncmp),
            "approved":              this.ipCommonCriteriaDomain.query.approved == true ? "T" : (this.ipCommonCriteriaDomain.query.approved == false ? 'F' : this.ipCommonCriteriaDomain.query.approved),
            "completed":             this.ipCommonCriteriaDomain.query.completed == true ? "T" : (this.ipCommonCriteriaDomain.query.completed == false ? 'F' : this.ipCommonCriteriaDomain.query.completed),
            "dateApproved":          this.ipCommonCriteriaDomain.query.dateApproved ? dateToFrmtDate( this.ipCommonCriteriaDomain.query.dateApproved ) : this.ipCommonCriteriaDomain.query.dateApproved,
            "dateCompleted":         this.ipCommonCriteriaDomain.query.dateCompleted ? dateToFrmtDate( this.ipCommonCriteriaDomain.query.dateCompleted ) : this.ipCommonCriteriaDomain.query.dateCompleted,
            "machineDataDeviceId":   this.ipCommonCriteriaDomain.query.deviceId,
            "queryLbu":              this.ipCommonCriteriaDomain.usingChildren
        };
        this.ipCommonCriteriaQueryService.queryIpCommonCriteria( params ).subscribe( data => {
            if ( data.message ) {
                let warningMessage = this.vari[0][data.message] || data.message;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {})
            } else {
                this.ipCommonCriteriaDomain.clearList();
                this.ipCommonCriteriaDomain.criteriaGridData = lodash.cloneDeep(data.commonCriteriaList);
                for ( let row of this.ipCommonCriteriaDomain.criteriaGridData ) {
                    row.isInstTextRevised = 'F';
                    row.isReviewTextRevised = 'F';
                }
                this.ipCommonCriteriaDomain.setCurrentGridResults( lodash.cloneDeep(this.ipCommonCriteriaDomain.criteriaGridData) );
                this.ipCommonCriteriaDomain.newQueryExecuted = true;
                this.ipCommonCriteriaDomain.modifiedCritRecord = {};
                this.uiRouter.stateService.go( 'app.ipcommoncriteria.ipcommoncriterialist' );
            }
        } );
    }

    queryClear () {
        this.ipCommonCriteriaDomain.query = {
            "critCode":              "",
            "skillLevel":            "",
            "defectLocation":        "",
            "referenceLocation":     "",
            "critDate":              null,
            "whoModified":           "",
            "critStatus":            "",
            "critDesc":              "",
            "classification":        "",
            "prvntIfPriorCritIncmp": undefined,
            "approved":              undefined,
            "completed":             undefined,
            "revisionRequired":      undefined,
            "dateApproved":          null,
            "approvedBy":            "",
            "dateCompleted":         null,
            "completedBy":           "",
            "accountabilityType":    ""
        };
        this.ipCommonCriteriaDomain.usingChildren = false;
    }

    clickWarningOk () {
    }

    //Find Form
    openDefectLocationFindForm() {
       this.defectLocationFindFormComponent.showFindForm();
    }

    defectLocationFindFormGridClickOK(selectedRow) {
        this.ipCommonCriteriaDomain.query.defectLocation = selectedRow[0].defectLocation;
    }

    openLoginIdForm(fieldToUpdate) {
        this.fieldToUpdate = fieldToUpdate;
        this.loginIdFindFormComponent.showFindForm();
    }

    loginIdFindFormGridClickOK(selectedRowsData) {
        if (selectedRowsData && selectedRowsData.length > 0) {
            this.ipCommonCriteriaDomain.query[this.fieldToUpdate] = selectedRowsData[0].loginId;
        }
    }

    openSkillLevelFindFormModal () {
        
        this.skillLevelFindFormComponent.showFindForm();
    }

    skillLevelFindFormGridClickOK ( rowData ) {
        
        if (rowData && rowData.length > 0) {
            this.ipCommonCriteriaDomain.query.skillLevel = rowData[0].skillLevel;
        }
    }

    findFormCommonCrit () {
        this.commonCriteriaFindFormComponent.showFindForm("IP");
    }

    commonCriteriaFindFormGridClickOK ( rowData ) {
        this.ipCommonCriteriaDomain.query.critCode = rowData[0].critCode;
    }

    openCriteriaClassCodeFindForm () {
        this.criteriaClassCodeFindFormComponent.showFindForm();
    }

    criteriaClassCodeFindFormGridClickOK (selectedRows) {
        if (selectedRows && selectedRows.length > 0 && selectedRows[0] && selectedRows[0].classification) {
            this.ipCommonCriteriaDomain.query.classification = selectedRows[0].classification;
        }
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }



}

