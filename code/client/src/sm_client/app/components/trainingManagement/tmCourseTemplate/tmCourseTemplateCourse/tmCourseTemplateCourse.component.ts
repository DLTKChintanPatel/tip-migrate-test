import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { Router } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TmCourseTemplateCommonController } from "../tmCourseTemplateCommon.controller";
import { TmCourseTemplateCourseService } from "./tmCourseTemplateCourse.service";
// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TmCourseTemplateDomain } from "../tmCourseTemplate.domain";
import { TmCourseTemplateService } from "../tmCourseTemplate.service";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { SkillLevelFindFormComponent, SkillLevelFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component";
import { PersonnelIdFindFormComponent, PersonnelIdFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/personnelIdFindForm/personnelIdFindForm.component";
import { DxHtmlEditorComponent } from "devextreme-angular";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { FindFormSkillLevelRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormSkillLevelRequestDTO.model";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";

@Component({
    selector: 'tm-course-template-course',
    templateUrl: './tmCourseTemplateCourse.html',
    standalone: true,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        FormsModule,
        SkillLevelFindFormComponent,
        PersonnelIdFindFormComponent
    ],     
})

export class TmCourseTemplateCourse extends TmCourseTemplateCommonController implements OnInit, OnDestroy, AfterViewInit {
    memoText: string = null;
    trainingMethodList: string[];
    roomSetupList: string[];
    followUpFrequencyList: string[];

    skillLevelFindForm = new LazyLoadedChildHelper<SkillLevelFindFormComponent>();
    @ViewChild(SkillLevelFindFormComponent) set skillLevelFindFormInit(e: SkillLevelFindFormComponent) {
        this.skillLevelFindForm.componentSetter(e);
    }

    personnelIdFindForm = new LazyLoadedChildHelper<PersonnelIdFindFormComponent>();
    @ViewChild(PersonnelIdFindFormComponent) set personnelIdFindFormInit(e: PersonnelIdFindFormComponent) {
        this.personnelIdFindForm.componentSetter(e);
    }
    @ViewChild("coursePurposeHtmlEditor") coursePurposeHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("coursePurposeAttachment") coursePurposeAttachmentComponent: TipAttachmentBarComponent;

    constructor(private tmCourseTemplateCourseService: TmCourseTemplateCourseService,
        public navigationService: NavigationService, public domain: TmCourseTemplateDomain, 
        public tipSharedService: TipSharedService, public tmCourseTemplateService: TmCourseTemplateService, router: Router) {
        super("tmCourseTemplateCourse", navigationService, domain, tipSharedService, tmCourseTemplateService, router);
        this.angularDataService = tipSharedService.angularDataService;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.loadInstructionMemoText();
            this.getSkillLevelDesc();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.initAttachmentBars ();
        this.loadInstructionMemoText();
        this.getTrainingMethodList();
        this.getRoomSetupList();
        this.getFollowupFrequencyList();
        this.getTmParameters();
        this.getSkillLevelDesc();
        this.getEditorConfig();
    }

    initAttachmentBars () {
        let user = this.getUser();
        let userData = user.getUserData();

        this.domain.attachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "TM",
            "canInsertAttachment": (userData.businessUnitObj.attachmentInsert == "T"),
            "maxAttachmentSize":   userData.setupObj.maxAttachmentSize,
            "allowProprietary":    (userData.consolidatedSecurityGroup.allowProprietaryAttachments == "T"),
            "canShowProprietary":  (userData.businessUnitObj.proprietaryAttachments == "T"),
            "businessUnit":        userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.domain.allAttachmentBarComponent = [ this.coursePurposeAttachmentComponent ];
    }

    loadInstructionMemoText () {
        if (this.domain.currentSelectedRecord) {
            this.domain.attachmentSettings = {
                ...this.domain.attachmentSettings,
                attachmentGrp: this.domain.currentSelectedRecord ? this.domain.currentSelectedRecord.attachmentGrp : 0,
                isViewOnly: this.domain.isScreenReadOnly  || this.domain.currentSelectedRecord.RStatus == 'I' || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit,
                businessUnit: this.domain.currentSelectedRecord.businessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit
            };
            // crit instruction
            let memoTextReqDto: MemoRequestDTO = {
                "moduleType":   "TM",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.ctMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };

            if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
                this.tmCourseTemplateCourseService
                    .getMemoText( memoTextReqDto )
                    .subscribe( data => {
                        if ( data && data.memoHtml !== null && data.memoHtml !== "" ) {
                            this.memoText = data.memoHtml;
                        } else {
                            this.memoText = '';
                        }
                        this.domain.memoText = this.memoText;
                    } );
            } else {
                this.memoText = '';
                this.domain.memoText = "";
            }
            this.domain.memoTextEdited = false;
        }
    }

    getTmParameters() {
        this.tmCourseTemplateCourseService
            .getTmParameters({ "businessUnit": this.userData.businessUnit })
            .subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.tmSetup = data.setup;
                }
            });
    }

    getTrainingMethodList() {
        this.tmCourseTemplateCourseService
            .getTmTrainingMethodList({ "businessUnit": this.userData.businessUnit })
            .subscribe(data => {
                this.trainingMethodList = data.trainingMethodList.map(item => item.trainingMethod) || [];
                this.trainingMethodList.sort();
            });
    }

    getRoomSetupList() {
        this.tmCourseTemplateCourseService
            .getTmRoomSetupList({ "businessUnit": this.userData.businessUnit })
            .subscribe(data => {
                this.roomSetupList = data.roomSetupList.map(item => item.roomSetup) || [];
                this.roomSetupList.sort();
            });
    }

    getFollowupFrequencyList() {
        this.tmCourseTemplateCourseService
            .getTmSurveyFollowUpFreqList({ "businessUnit": this.userData.businessUnit })
            .subscribe(data => {
                this.followUpFrequencyList = data.surveyFollowUpList.map(item => item.surveyFreq) || [];
                this.followUpFrequencyList.sort();
            });
    }

    getSkillLevelDesc() {
        let params: FindFormSkillLevelRequestDTO = {
            "skillLevel":       this.domain.currentSelectedRecord.skillLevel,
            "skillDesc":        null,
            "trainingTypeCode": null,
            "trainingType":     null,
            "skillClass":       null,
            "moduleType":       null,
            "businessUnit":     this.userData.businessUnit
        };
        this.tmCourseTemplateCourseService.findSkillLevelList(params).subscribe(data =>{
            if (!data.message && data.skillLevelList && data.skillLevelList.length == 1) {
                this.domain.currentSelectedRecord.skillLevelDesc = data.skillLevelList[0].skillDesc;
            } else {
                this.domain.currentSelectedRecord.skillLevelDesc = "";
            }
        });
    }

    openSkillLevelFind() {
        if (!this.openFindForm()) {
            return;
        }
        this.skillLevelFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    skillLevelFindFormGridClickOK(selectedRowData: SkillLevelFindFormEvent) {
        if (selectedRowData && selectedRowData.length > 0) {
            this.domain.currentSelectedRecord.skillLevel = selectedRowData[0].skillLevel;
            this.domain.currentSelectedRecord.skillLevelDesc = selectedRowData[0].skillDesc;
            this.dataChanged();
        }
    }

    openPersonnelIdFindFormModal() {
        if (!this.openFindForm()) {
            return;
        }
        this.personnelIdFindForm.loadComponent().then(component => {
            component.showFindForm(false, true);
        });
    }

    personnelIdFindFormGridClickOK(selectedRowData: PersonnelIdFindFormEvent) {
        if (selectedRowData && selectedRowData.length > 0) {
            this.domain.currentSelectedRecord.instructorId = selectedRowData[0].personnelId;
            this.dataChanged();
        }
        setTimeout(function() {
            $("#instructorId").focus()
            ;
        }, 200);
    }

    dataChanged() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    memoTextUpdated() {
        this.domain.memoTextEdited = true;
        this.dataChanged();
    }

    coursePurposeAttachmentSaveEvent(attachmentGrp) {
        this.domain.currentSelectedRecord.attachmentGrp = attachmentGrp;
        this.dataChanged();
    }

    getEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.memoTextUpdated();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.coursePurposeHtmlEditorComponent, editorConfig);
    }

    isMemoReadOnly() {
        return this.domain.isScreenReadOnly  || !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.RStatus == 'I' || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit;
    }

    openFindForm() {
        return !this.domain.isScreenReadOnly && this.domain.currentSelectedRecord.RStatus == 'A' 
            && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                //, TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}// Missing CommonModule export
