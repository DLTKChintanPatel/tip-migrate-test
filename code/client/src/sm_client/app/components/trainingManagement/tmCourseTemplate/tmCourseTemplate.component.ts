'use restrict';
import lodash from 'lodash';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";
import { TmCourseTemplateDomain } from "./tmCourseTemplate.domain";
import { TmCourseTemplateService } from "./tmCourseTemplate.service";
import { TmCourseTemplateCommonController } from './tmCourseTemplateCommon.controller';

@Component({
    selector: 'tm-course-template',
    templateUrl: './tmCourseTemplate.html'
})

export class TmCourseTemplate extends TmCourseTemplateCommonController implements OnInit, OnDestroy {
    constructor(public dataService: DataService, 
        public domain: TmCourseTemplateDomain,
        public uiRouter: UIRouter, public tipSharedService: TipSharedService,
        public tmCourseTemplateService: TmCourseTemplateService) {
        super("tmCourseTemplate", dataService, uiRouter, domain, tipSharedService, tmCourseTemplateService);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    disableNext() {
        return this.domain.recordEdited || !this.domain.currentTmCourseTemplateGridResults || !this.domain.currentTmCourseTemplateGridResults.length || this.domain.currentRecordIndex == this.domain.currentTmCourseTemplateGridResults.length - 1;
    }

    disablePrev() {
        return this.domain.recordEdited || !this.domain.currentTmCourseTemplateGridResults || !this.domain.currentTmCourseTemplateGridResults.length || !this.domain.currentRecordIndex;
    }

    prevRecord() {
        if (this.domain.currentTmCourseTemplateGridResults && this.domain.currentTmCourseTemplateGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentTmCourseTemplateGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentTmCourseTemplateGridResults && this.domain.currentTmCourseTemplateGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentTmCourseTemplateGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentTmCourseTemplateGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentTmCourseTemplateGridResults && this.domain.currentTmCourseTemplateGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentTmCourseTemplateGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentTmCourseTemplateGridResults && this.domain.currentTmCourseTemplateGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentTmCourseTemplateGridResults.length - 1;
            this.setRecord(this.domain.currentTmCourseTemplateGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
        this.domain.recordEdited = false;
        this.domain.saveDataDisable = true;
        this.domain.newRecord = false;
        // this.Scope.$broadcast('RECORD_CHANGED');
    }

    saveData() {

    }
    
    deleteData() {

    }

    cancelData() {

    }

    reactiveCourseTemplateRecord() {

    }

    deleteSegment() {

    }

    createNew() {
        this.domain.currentSelectedRecord = {
            "tmCourseTemplatesPk": 0,
            "budgetApproved":      "F",
            "attachmentGrp":       0,
            "certificateReq":      "F",
            "courseId":            "",
            "followupSurveyReq":   "F",
            "gradeReq":            "F",
            "RStatus":             "A",
            "surveyReq":           "F",
            "testingReq":          "F",
            "refresherCourseOnly": "F",
            "businessUnit":        this.userData.businessUnit
        };
        this.domain.newRecord = true;
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
        $("#coursePurposeMemo").html('');
        this.domain.memoText = "";
        this.uiRouter.stateService.go('app.tmcoursetemplate.tmcoursetemplatecourse', {}, { "reload": "app.tmcoursetemplate.tmcoursetemplatecourse" });
    }
}