'use strict';
import * as lodash from 'lodash';
import { OnInit, AfterViewInit, Component, ElementRef, Output, ViewChild, EventEmitter, input } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { makeModalResizableAndDraggable, showModal, hideModal } from '../../../utils/htmlComponentUtils';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from '../enums-angular';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { Enums } from '../enums-angular';
import { TipInfoDrilldownComponent } from "../tipInfoDrilldown/tipInfoDrilldown.component";
import { UserSkillLevelAccessInfo } from 'src/sm_client/app/common/dataservice/domain/userSkillLevelAccessInfo.model';
import { SkillLevelOverrideDTO } from 'src/sm_client/app/common/dataservice/dto/skillLevelOverrideDTO.model';
import { GSkillLevelOverride } from 'src/sm_client/app/common/dataservice/domain/gSkillLevelOverride.model';
import { map } from 'rxjs/operators';
import { CheckSkillLevelActiveResponseDTO } from 'src/sm_client/app/common/dataservice/dto/checkSkillLevelActiveResponseDTO.model';
import { CheckSkillLevelActiveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/checkSkillLevelActiveRequestDTO.model';

const USER = new WeakMap();

@Component({
    selector: 'tip-skill-validation',
    templateUrl: './tipSkillValidation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent,
        TipAttachmentBarComponent,
        TipInfoDrilldownComponent
    ]
})
export class TipSkillValidationComponent implements OnInit, AfterViewInit {

    lang = input<any>();
    @Output() onOkClicked = new EventEmitter<any>();
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild("skillValidationAttachment") skillValidationAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("skillLevelModal") skillLevelModalComponent: ElementRef;
    @ViewChild("supervisorOverride") supervisorOverrideComponent: ElementRef;
    @ViewChild(TipInfoDrilldownComponent) infoDrilldown: TipInfoDrilldownComponent;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    skillValidationGridContainer: string;
    skillValidationGenericName: string;
    skillValidationGridConfig: TipGridConfig<any>;
    skillValidationGridData: UserSkillLevelAccessInfo[];
    skillvalidationAttachSettings: TipAttachmentSettings;
    userData: any;
    overrideComments: any;
    supervisorPassword: string;
    supervisorLoginId: string;
    supervisorAuthenticateSuccess: boolean;
    errorMessageShow: boolean;
    screenIsViewOnly: any;
    disableSupervisorOverride: boolean;
    lookupParams: SkillValidationParams;
    enums: Enums;
    drawRedBorder: boolean;
    authenticateWarningMessage: string;
    skillLevelOverrideListData: GSkillLevelOverride[];

    constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        USER.set(this, angularDataService.getUser());

        this.skillValidationGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SKILL_VALIDATION_LIST_GRID_CONTAINER;
        this.skillValidationGenericName = GRID_CONTAINERS_GENERIC_NAMES.SKILL_VALIDATION_GENERIC_NAME;
        this.initAttachmentBars();
    }

    ngOnInit(): void {
        this.userData = this.angularDataService.getUser().getUserData();

        $("#supervisorOverrideId").keyup((event) => {
            let currentlyFocusedId = document?.activeElement?.id;
            if (event.keyCode == 13) {
                this.carriageReturnPressed(currentlyFocusedId);
            } else if (event.keyCode == 9) {
                this.tabPressed(currentlyFocusedId);
            }
        });
    }

    ngAfterViewInit(): void {
        makeModalResizableAndDraggable(this.skillLevelModalComponent.nativeElement);
        this.initialize();
    }

    initAttachmentBars() {
        this.skillvalidationAttachSettings = {
            "isViewOnly": true,
            "moduleType": lodash.get(this, "lookupParams.module", "G"),
            "canInsertAttachment": true,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": this.userData?.businessUnit,
            "attachmentGrp": 0,
            "viewingDoc": false
        };
        this.setupAttachBars(this.skillvalidationAttachSettings);
    }

    initialize() {
        this.skillValidationGridConfig = this.getSkillValidationListGridConfig();
        this.skillValidationGridData = [];
        this.initAttachmentBars();
        this.overrideComments = null;
        this.supervisorPassword = "";
        this.supervisorLoginId = this.userData.supervisor;
        this.errorMessageShow = false;
        this.supervisorAuthenticateSuccess = false;
        this.skillvalidationAttachSettings.isViewOnly = true;
        this.skillvalidationAttachSettings.attachmentGrp = 0;
        this.screenIsViewOnly = this.lookupParams?.screenIsViewOnly;
        // TWJ-5314 - Disable skill override function if user is samlUser and suppressSSOApproval param is true
        this.disableSupervisorOverride = (this.userData.samlUser === true && this.userData.setupObj.suppressSsoApproval == 'T');
        this.checkSkill();
    }

    checkSkill() {
        this.skillValidationGridData = [];
        if (this.lookupParams) {
            let params = {
                "value": this.lookupParams.value,
                "valueSn": this.lookupParams.valueSn,
                "valueType": this.lookupParams.valueType,
                "businessUnit": this.userData.businessUnit
            };
            this.angularDataService.getSkillLevelValidation(params).subscribe(data => {
                if (data?.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(this.lang()[warningMessage] ? this.lang()[warningMessage] : warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.skillValidationGridData = data?.skillList;
                    let lacksSkill = false;
                    let firstLackingSkill: UserSkillLevelAccessInfo = null;
                    for (let skill of this.skillValidationGridData) {
                        if (skill.skillCurrent == 'No') {
                            lacksSkill = true;
                            if (!firstLackingSkill) {
                                firstLackingSkill = skill;
                            }
                        }
                    }
                    if (lacksSkill && firstLackingSkill) {
                        let checkRequest: CheckSkillLevelActiveRequestDTO = {
                            skillLevel: firstLackingSkill.skillLevel,
                            businessUnit: this.userData.businessUnit
                        };

                        this.angularDataService.checkSkillLevelActive(checkRequest).subscribe(
                            (response: CheckSkillLevelActiveResponseDTO) => {
                                if (response && response.isActive) {
                                    this.proceedWithSkillValidationModal();
                                } else {
                                    const messageKey = response?.message ?? "SKILL_LEVEL_DELETED_OPERATION_CODE";
                                    const errorMessage = this.getVariMessage(messageKey).replace("%1%", firstLackingSkill.skillLevel);
                                    this.messageDialogBoxService.show(errorMessage, MESSAGE_DIALOG_BOX.OK);
                                }
                            },
                            (error) => {
                                console.error("Error checking skill level active status", error);
                            }
                        );
                    } else {
                        let skillLevelValidationResponse: SkillLevelValidationResponse = {
                            "validation": true
                        }
                        this.onOkClicked.emit(skillLevelValidationResponse);
                        hideModal(this.skillLevelModalComponent.nativeElement);
                    }
                }
            });
        }
    }

    proceedWithSkillValidationModal() {
        if (this.userData.samlUser === true) {
            this.skillLevelOverrideListData = [];
            let params: SkillLevelOverrideDTO = {
                "modLinkFrom": this.lookupParams.modLinkFrom,
                "modLinkPk": this.lookupParams.valueSn,
                "overriddenFor": this.userData.loginId,
                "businessUnit": this.userData.businessUnit,
            }
            this.angularDataService.checkSkillOverride(params).subscribe(data => {
                if (data?.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(this.lang()[warningMessage] ? this.lang()[warningMessage] : warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.skillLevelOverrideListData = data?.gSkillLevelOverrideList;
                    if (this.skillLevelOverrideListData && this.skillLevelOverrideListData.length > 0) {
                        let overrideCommentsText;
                        let params1 = {
                            "moduleType": this.lookupParams.module,
                            "rStatus": "A",
                            "mtsn": this.skillLevelOverrideListData[0].overrideMtsn,
                            "businessUnit": this.skillLevelOverrideListData[0].businessUnit
                        };
                        this.angularDataService.getMemoText(params).pipe(map(res => res.body)).subscribe(data => {
                            overrideCommentsText = data.text;
                        });
                        let skillLevelValidationResponse: SkillLevelValidationResponse = {
                            "validation": true,
                            "overrideComments": overrideCommentsText,
                            "attachmentGrp": this.skillLevelOverrideListData[0].overrideAttachmentGrp,
                            "whoApproved": this.skillLevelOverrideListData[0].whoApproved
                        }
                        this.onOkClicked.emit(skillLevelValidationResponse);
                    } else {
                        showModal(this.skillLevelModalComponent.nativeElement)
                    }
                }
            });
        } else {
            showModal(this.skillLevelModalComponent.nativeElement)
        }
    }

    openSupervisorOverrideModal() {
        if (this.userData.samlUser != true) {
            showModal(this.supervisorOverrideComponent.nativeElement)
            $("#loginIdInput").trigger("focus");
            if (!this.isNullOrEmptyString(this.supervisorLoginId)) {
                $("#loginIdInput").select();
            }
        } else if (this.userData.samlUser === true) {
            console.log("Open SSO Login");
            let valueSn = this.lookupParams.valueSn;
            window.localStorage.setItem('modLinkFrom', this.lookupParams.modLinkFrom);
            window.localStorage.setItem('modLinkPk', valueSn.toString());
            window.localStorage.setItem('supervisorLoginId', this.userData.supervisor);
            window.localStorage.setItem('overriddenFor', this.userData.loginId);
            window.localStorage.setItem('businessUnit', this.userData.businessUnit);
            window.localStorage.setItem('validateSuperviseOverride', "false");
            if (this.lookupParams && this.lookupParams.modLinkFrom == 'RI_RESULT') {
                window.localStorage.setItem('moduleName', 'RI_SUPERVISOR_OVERRIDE');
            } else if (this.lookupParams && this.lookupParams.modLinkFrom == 'IP_RESULT') {
                window.localStorage.setItem('moduleName', 'IP_SUPERVISOR_OVERRIDE');
            } else if (this.lookupParams && this.lookupParams.modLinkFrom == 'GT_CAL_RESULT') {
                window.localStorage.setItem('moduleName', 'GT_SUPERVISOR_OVERRIDE');
            }
            window.open("../saml/login", '_blank');
            showModal('#newuserDetectMessage');
        }
    }

    performOverride() {
        if (this.overrideComments) {
            let skillLevelValidationResponse: SkillLevelValidationResponse = {
                "validation": true,
                "overrideComments": this.overrideComments,
                "attachmentGrp": this.skillvalidationAttachSettings.attachmentGrp,
                "whoApproved": this.supervisorLoginId
            }
            this.onOkClicked.emit(skillLevelValidationResponse);
            hideModal(this.supervisorOverrideComponent.nativeElement);
            let warningMessage = this.lang().AUTHENTICATION_SUCCESSFUL;
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
        } else {
            this.drawRedBorder = true;
            this.authenticateWarningMessage = this.lang().SUPPERVISOR_COMMENT_WARNING;
            this.errorMessageShow = true;
        }
    }

    validateSupervisor() {
        if (this.supervisorLoginId && this.supervisorPassword) {
            let params = {
                "loginId": this.supervisorLoginId,
                "password": this.supervisorPassword,
                "validateSuperviseOverride": true
            };
            this.angularDataService.supervisorAuthenticate(params).subscribe(data => {
                if (data?.message) {
                    this.authenticateWarningMessage = this.getVariMessage(data.message);
                    this.errorMessageShow = true;
                } else {
                    this.errorMessageShow = false;
                    this.supervisorAuthenticateSuccess = true;
                    this.skillvalidationAttachSettings.isViewOnly = false;
                }
            });
        } else {
            this.authenticateWarningMessage = this.lang().INVALID_LOGIN_PASS;
            this.errorMessageShow = true;
            $("#loginIdInput").trigger("focus");
            if (!this.isNullOrEmptyString(this.supervisorLoginId)) {
                $("#loginIdInput").select();
            }
        }
    }

    getVariMessage(keyFori18nTranslation) {
        /** Trim the key first and then
         * if it exists in property file return value  else return key
         **/
        let translatedi18nPropertyValue = "";
        if (keyFori18nTranslation) {
            translatedi18nPropertyValue = keyFori18nTranslation.trim();
            if (this.lang()[translatedi18nPropertyValue]) {
                translatedi18nPropertyValue = this.lang()[translatedi18nPropertyValue];
            }
        }
        return translatedi18nPropertyValue;
    }

    skillLevelValidationCancel() {
        let skillLevelValidationResponse: SkillLevelValidationResponse = {
            "validation": false
        }
        this.onOkClicked.emit(skillLevelValidationResponse);
    }

    setupAttachBars(settings: TipAttachmentSettings) {
        let user = this.getUser();
        let userData = user.getUserData();
        settings.canInsertAttachment = (userData.businessUnitObj.attachmentInsert == "T");
        settings.maxAttachmentSize = userData.setupObj.maxAttachmentSize;
        settings.allowProprietary = (userData.consolidatedSecurityGroup.allowProprietaryAttachments == "T");
        settings.canShowProprietary = (userData.businessUnitObj.proprietaryAttachments == "T");
        if (!settings.businessUnit) {
            settings.businessUnit = userData.businessUnit;
        }
    }

    skillvalidationAttachmentSaveEvent(event) {
        this.skillvalidationAttachSettings.attachmentGrp = event;
    }

    getUser() {
        return USER.get(this);
    }

    getSkillValidationListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.skillValidationGridContainer);
        gridConfig.columns = this.getListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig['bindingOptions'] = {
            "dataSource": 'vm.results'
        };
        gridConfig['selection'] = {
            "mode": 'single'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
        };
        gridConfig['onRowClick'] = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
        };
        return gridConfig;
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption": lang['SKILL_LEVEL']
            },
            {
                "alignment": 'center',
                "dataField": 'skillDesc',
                "caption": lang['SKILL_DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'skillCurrent',
                "caption": lang['SKILL_CURRENT']
            },
            {
                "alignment": 'center',
                "dataField": 'hasSkillObtained',
                "caption": lang['OBTAINED']
            },
            {
                "alignment": 'center',
                "dataField": 'hasSkillExpired',
                "caption": lang['EXPIRED']
            },
            {
                "alignment": 'center',
                "dataField": 'dateExpired',
                "dataType": 'date',
                "caption": lang['DATE_EXPIRED']
            }
        ];
        return columns;
    }

    drilldownLoginId(value) {
        this.infoDrilldown.viewInfoDrilldown(value, this.lang()?.LOGIN_ID, new Enums().INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    carriageReturnPressed(id) {
        switch (id) {
            case "loginIdInput":
                $("#passwordInput").trigger("focus");
                break;
            case "passwordInput":
            case "authenticateSupervisor":
                this.validateSupervisor();
                break;
            default:
                $("#loginIdInput").trigger("focus");
                break;
        }
    }

    tabPressed(id) {
        switch (id) {
            case "passwordInput":
                break;
            case "authenticateSupervisor":
                this.validateSupervisor();
                break;
            default:
                break;
        }
    }

    isNullOrEmptyString(field) {
        return field == null || field == "";
    }

    checkSkillValidation(params: SkillValidationParams) {
        if (params) {
            this.lookupParams = params;
        } else {
            this.lookupParams = {};
        }
        this.initialize();
    }

    updateDmWhereUsedList(attachmentGrp: number): void {
        const settings = this.skillValidationAttachmentBar.settings();
        this.skillvalidationAttachSettings = {
            ...settings,
            prevAttachGrp: 0,
            attachmentGrp: attachmentGrp
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.skillvalidationAttachSettings],
            this.skillValidationAttachmentBar.attachmentService,
            this.skillValidationAttachmentBar.lang()
        );
    }
}

export type SkillValidationParams = {
    value?: string;
    valueSn?: number;
    valueType?: string;
    businessUnit?: string;
    screenIsViewOnly?: boolean;
    modLinkFrom?: string;
    module?: string;
}

type SkillLevelValidationResponse = {
    validation: boolean,
    overrideComments?: string,
    attachmentGrp?: number,
    whoApproved?: string
}// Missing CommonModule export
