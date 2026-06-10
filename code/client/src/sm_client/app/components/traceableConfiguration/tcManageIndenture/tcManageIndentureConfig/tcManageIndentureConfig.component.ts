'use strict';
import { Component, OnInit, OnDestroy, AfterViewInit, ChangeDetectionStrategy, signal, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {TcManageIndentureCommmonController} from "../tcManageIndentureCommmon.controller";
import {TcManageIndentureConfigService} from "./tcManageIndentureConfig.service";
import * as lodash from 'lodash';
import {
    TipAttachmentBarComponent,
    TipAttachmentSettings
} from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import {updateGSerialAssignRequestDTO} from "src/sm_client/app/common/dataservice/dto/updateGSerialAssignRequestDTO.model";
import {TipQaUiElement, TipQaUiElementId} from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import {TipQaUiSignalComponent} from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component";
import {uiLayoutUtils} from "../../../../utils/uiLayoutUtils";
import {GSerialAssign} from "src/sm_client/app/common/dataservice/domain/gSerialAssign.model";
import {TraceableConfigurationDomain} from "../../traceableConfiguration.domain";
import {MemoResponseDTO} from "src/sm_client/app/common/dataservice/dto/memoResponseDTO.model";
import {TraceableIndenturedTreeView} from "src/sm_client/app/common/dataservice/dto/traceableIndenturedTreeView.model";

@Component({
    selector: 'tc-manage-indenture-config',
    templateUrl: './tcManageIndentureConfig.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttachmentBarComponent,
        TipQaUiSignalComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})

export class TcManageIndentureConfigComponent extends TcManageIndentureCommmonController implements OnInit, OnDestroy, AfterViewInit  {
    tcManageIndentureConfigService : TcManageIndentureConfigService;
    domain : TraceableConfigurationDomain;
    isScreenViewOnly = signal<boolean>(false);
    refreshDataSource = signal<number>(0);

    manageIndenturedConfig = signal<GSerialAssign>({});
    manageIndenturedSelectedRow = signal<TraceableIndenturedTreeView>({});
    memoText = signal<MemoResponseDTO>({});
    memoTextEdited = signal<boolean>(false);
    serialAssignAttachSettings = signal<TipAttachmentSettings | null>(null);

    snRelation = signal<TipQaUiElement[]>([]);
    securityControlled = signal<TipQaUiElement[]>([]);
    detailView = signal<TipQaUiElement[]>([]);
    lookUpUIElementById: Map<TipQaUiElementId, TipQaUiElement>;

    dataGrid = viewChild.required<GridComponent>(GridComponent);
    serialAssignAttachment = viewChild.required<TipAttachmentBarComponent>('serialAssignAttachment');

    constructor(tcManageIndentureConfigService : TcManageIndentureConfigService,
                traceableConfigurationDomain : TraceableConfigurationDomain,tipSharedService: TipSharedService, protected router: Router) {
        super("tcManageIndentureConfig", traceableConfigurationDomain, tipSharedService, router )

        this.tcManageIndentureConfigService = tcManageIndentureConfigService;
        this.domain = traceableConfigurationDomain;
    }

    ngOnInit(): void {
        super.onInit();

        this.manageIndenturedConfig.set({});
        this.manageIndenturedSelectedRow.set({});
        this.memoText.set({});
        this.domain.isConfigUpdating = false;

        this.isScreenViewOnly.set(this.domain.viewOnly);

        if (this.domain.manageIndenturedListsData) {
            this.manageIndenturedConfig.set(lodash.cloneDeep(this.domain.manageIndenturedListsData.serialRelation));
            this.memoText.set(this.domain.manageIndenturedMemoText);
            if (!this.domain.manageIndenturedListsData.serialRelation) {
                this.setScreenViewOnly();
            }
        } else {
            this.setScreenViewOnly();
        }
        if (this.domain.manageIndenturedSelectedRow) {
            this.manageIndenturedSelectedRow.set(lodash.cloneDeep(this.domain.manageIndenturedSelectedRow));
        }
        this.loadUi();

        this.subscribeToEventQueueService(this.domain, "tcManageIndentureRowChange", () => {
            this.manageIndenturedSelectedRow.set(lodash.cloneDeep(this.domain.manageIndenturedSelectedRow));
            this.manageIndenturedConfig.set(lodash.cloneDeep(this.domain.manageIndenturedListsData.serialRelation));
            const attachSettings = this.serialAssignAttachSettings();
            if(attachSettings) {
                this.serialAssignAttachSettings.update(settings => ({ ...settings!, attachmentGrp: 0 }));
            }
            this.memoText.set(lodash.cloneDeep(this.domain.manageIndenturedMemoText));
            if (this.domain.manageIndenturedListsData.serialRelation) {
                const attachSettings = this.serialAssignAttachSettings();
                if(attachSettings) {
                    this.serialAssignAttachSettings.update(settings => ({ ...settings!, attachmentGrp: lodash.cloneDeep(this.manageIndenturedConfig().custSnAttachmentGrp) }));
                }
            } else {
                this.setScreenViewOnly();
            }
            this.loadUi();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() : void {
        this.initAttachmentBars();
    }

    loadUi() : void {
        this.defaultUiFields();
        let combinedArrayOfAllSection = [ this.snRelation(), this.securityControlled(), this.detailView() ];
        combinedArrayOfAllSection.forEach(view => uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view));
        this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
    }

    saveSerialNumRel() : void {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            let params : updateGSerialAssignRequestDTO = {
                "gSerialAssign": this.manageIndenturedConfig(),
                "memoText":      this.memoText().text,
                "memoEdited":    this.memoTextEdited()
            };
            params.gSerialAssign.whoModified = this.userData.loginId;
            this.tcManageIndentureConfigService.updateGSerialAssign(params)
                .subscribe(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else {
                        this.updateDmWhereUsedList();
                        this.manageIndenturedConfig.set(data.serialAssign);
                        this.domain.manageIndenturedListsData.serialRelation = lodash.cloneDeep(this.manageIndenturedConfig());
                        this.domain.manageIndenturedMemoText = lodash.cloneDeep(this.memoText());
                        this.memoTextEdited.set(false);
                        this.domain.isConfigUpdating = false;
                        this.loadUi();
                    }
                });
        });
    }

    cancelSerialNumRel() : void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.manageIndenturedConfig.set(lodash.cloneDeep(this.domain.manageIndenturedListsData.serialRelation));
            this.memoText.set(lodash.cloneDeep(this.domain.manageIndenturedMemoText));
            this.domain.isConfigUpdating = false;
            this.loadUi();
        });
    }

    //length is erroring out in super
    setScreenViewOnly () : void {
        let combinedArrayOfAllSection = [ this.snRelation(), this.securityControlled(), this.detailView() ];
        uiLayoutUtils.setScreenViewOnly( combinedArrayOfAllSection );
    }

    initAttachmentBars () : void {
        this.serialAssignAttachSettings.set({
            "isViewOnly":          this.isScreenViewOnly(),
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        });
        this.setupAttachBars( this.serialAssignAttachSettings() );
        this.domain.allAttachmentBarSettings = [ this.serialAssignAttachSettings() ];
        this.domain.allAttachmentBarComponents = [ this.serialAssignAttachment() ];
        const config = this.manageIndenturedConfig();
        if (config && config.custSnAttachmentGrp) {
            this.serialAssignAttachSettings.update(settings => ({ ...settings!, attachmentGrp: lodash.cloneDeep(config.custSnAttachmentGrp) }));
        }
    }

    serialAssignAttachmentsSaveEvent(attachmentGrp) : void {
        this.manageIndenturedConfig.update(config => ({ ...config, custSnAttachmentGrp: attachmentGrp }));
        this.dataModified();
    }

    defaultUiFields(): void {
        this.snRelation.set([
            {
                "id":             1,
                "elementType":    "input",
                "displayLabelID": "OPERATOR",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.manageIndenturedConfig(),
                "bindValue":      "operator",

            },
            {
                "id":             2,
                "elementType":    "input",
                "displayLabelID": "ASSIGN_REVISION",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.manageIndenturedConfig(),
                "bindValue":      "revision",

            },
            {
                "id":             3,
                "elementType":    "input",
                "displayLabelID": "PART_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.manageIndenturedConfig(),
                "bindValue":      "partNumber",

            },
            {
                "id":             4,
                "elementType":    "input",
                "displayLabelID": "END_USE_PART_MODEL_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.manageIndenturedConfig(),
                "bindValue":      "",

            },
            {
                "id":                5,
                "elementType":       "input",
                "displayLabelID":    "CUSTOMER_SERIAL_NUMBER",
                "isVisible":         true,
                "isReadOnly":        this.isScreenViewOnly(),
                "dataSource":        this.manageIndenturedConfig,
                "bindValue":         "customerNumber",
                "ngChangeEvent":     this.dataModified.bind(this),

            },
            {
                "id":             6,
                "elementType":    "input",
                "displayLabelID": "WORK_ORDER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.manageIndenturedConfig(),
                "bindValue":      "workOrder",

            },
            {
                "id":                7,
                "elementType":       "input",
                "displayLabelID":    "SALES_ORDER_NUMBER",
                "isVisible":         true,
                "isReadOnly":        this.isScreenViewOnly(),
                "dataSource":        this.manageIndenturedConfig,
                "bindValue":         "salesOrderNum",
                "ngChangeEvent":     this.dataModified.bind(this),

            },
            {
                "id":                8,
                "elementType":       "input",
                "displayLabelID":    "SALES_ORDER_LINE_NUMBER",
                "isVisible":         true,
                "isReadOnly":        this.isScreenViewOnly(),
                "dataSource":        this.manageIndenturedConfig,
                "bindValue":         "",
                "ngChangeEvent":     this.dataModified.bind(this),

            },
            {
                "id":                9,
                "elementType":       "input",
                "displayLabelID":    "ASSET_IDENTIFIER",
                "isVisible":         true,
                "isReadOnly":        this.isScreenViewOnly(),
                "dataSource":        this.manageIndenturedConfig,
                "bindValue":         "assetId",
                "ngChangeEvent":     this.dataModified.bind(this),

            },
            {
                "id":             10,
                "elementType":    "input",
                "displayLabelID": "ASSET_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.manageIndenturedConfig(),
                "bindValue":      "assetNumber",

            }
    ]);
        this.securityControlled.set([
            {
                "id":                11,
                "elementType":       "input",
                "displayLabelID":    "CUSTOMER",
                "isVisible":         true,
                "isReadOnly":        this.isScreenViewOnly(),
                "dataSource":        this.manageIndenturedConfig,
                "bindValue":         "customerNumber",
                "ngChangeEvent":     this.dataModified.bind(this),

            },
            {
                "id":                12,
                "elementType":       "input",
                "displayLabelID":    "PROJECT",
                "isVisible":         true,
                "isReadOnly":        this.isScreenViewOnly(),
                "dataSource":        this.manageIndenturedConfig,
                "bindValue":         "project",
                "ngChangeEvent":     this.dataModified.bind(this),

            },
            {
                "id":                13,
                "elementType":       "input",
                "displayLabelID":    "CONTRACT",
                "isVisible":         true,
                "isReadOnly":        this.isScreenViewOnly(),
                "dataSource":        this.manageIndenturedConfig,
                "bindValue":         "contract",
                "ngChangeEvent":     this.dataModified.bind(this),

            },
            {
                "id":                14,
                "elementType":       "input",
                "displayLabelID":    "CONTRACT_LINE",
                "isVisible":         true,
                "isReadOnly":        this.isScreenViewOnly(),
                "dataSource":        this.manageIndenturedConfig,
                "bindValue":         "contractLine",
                "ngChangeEvent":     this.dataModified.bind(this),

            },
            {
                "id":                15,
                "elementType":       "input",
                "displayLabelID":    "LOCATION_CODE",
                "isVisible":         true,
                "isReadOnly":        this.isScreenViewOnly(),
                "dataSource":        this.manageIndenturedConfig,
                "bindValue":         "locateCode",
                "ngChangeEvent":     this.dataModified.bind(this),

            },
            {
                "id":             16,
                "elementType":    "input",
                "displayLabelID": "LAST_OPERATION",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.manageIndenturedConfig(),
                "bindValue":      "lastOperation",

            }
    ]);
        this.detailView.set([
            {
                "id":             18,
                "elementType":    "input",
                "displayLabelID": "LOT_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.manageIndenturedSelectedRow(),
                "bindValue":      "lotCode",

            },
            {
                "id":             19,
                "elementType":    "input",
                "displayLabelID": "HEAT_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.manageIndenturedSelectedRow(),
                "bindValue":      "heatCode",

            },
            {
                "id":             20,
                "elementType":    "input",
                "displayLabelID": "DATE_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.manageIndenturedSelectedRow(),
                "bindValue":      "dateCode",

            },
            {
                "id":             21,
                "elementType":    "input",
                "displayLabelID": "TRACE_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.manageIndenturedSelectedRow(),
                "bindValue":      "traceCode",

            },
            {
                "id":             22,
                "elementType":    "input",
                "displayLabelID": "WORK_ORDER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.manageIndenturedSelectedRow(),
                "bindValue":      "workOrder",

            },
            {
                "id":             23,
                "elementType":    "input",
                "displayLabelID": "RECEIVER_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.manageIndenturedSelectedRow(),
                "bindValue":      "receiverNumber",

            },
            {
                "id":             24,
                "elementType":    "input",
                "displayLabelID": "SERIAL_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.manageIndenturedSelectedRow(),
                "bindValue":      "serialNumber",

            },
            {
                "id":             25,
                "elementType":    "input",
                "displayLabelID": "PART_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.manageIndenturedSelectedRow(),
                "bindValue":      "partNumber",

            },
            // {
            //     id: 26,
            //     elementType: "input",
            //     displayLabelID: "BUILD_REVISION",
            //     isVisible: true,
            //     isReadOnly: true,
            //     dataSourceName: "manageIndenturedSelectedRow",
            //     bindValue: "",

            // },
            {
                "id":             27,
                "elementType":    "input",
                "displayLabelID": "DESIGN_REVISION",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.manageIndenturedSelectedRow(),
                "bindValue":      "llDesignRevision",

            },
            {
                "id":             28,
                "elementType":    "input",
                "displayLabelID": "CUSTOMER_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.manageIndenturedSelectedRow(),
                "bindValue":      "llCustCode",

            },
            {
                "id":             29,
                "elementType":    "input",
                "displayLabelID": "REFERENCE_DESIGNATOR",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.manageIndenturedSelectedRow(),
                "bindValue":      "llRefDesignator",

            },
            {
                "id":             30,
                "elementType":    "input",
                "displayLabelID": "SOFTWARE_TYPE",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.manageIndenturedSelectedRow(),
                "bindValue":      "softwareType",
            },
            {
                "id":             31,
                "elementType":    "input",
                "displayLabelID": "ITEM_TYPE",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.manageIndenturedSelectedRow(),
                "bindValue":      "itemType",

            },
            {
                "id":             32,
                "elementType":    "input",
                "displayLabelID": "SOFTWARE_NAME",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.manageIndenturedSelectedRow(),
                "bindValue":      "softwareCscName",

            },
            // {
            //     id: 33,
            //     elementType: "checkbox",
            //     displayLabelID: "CONFIRMED",
            //     isVisible: true,
            //     isReadOnly: true,
            //     dataSourceName: "manageIndenturedSelectedRow",
            //     bindValue: "",

            // },
            // {
            //     id: 34,
            //     elementType: "checkbox",
            //     displayLabelID: "ACTIVE_RECORDS_ONLY",
            //     isVisible: true,
            //     isReadOnly: true,
            //     dataSourceName: "manageIndenturedSelectedRow",
            //     bindValue: "",

            // },
            // {
            //     id: 35,
            //     elementType: "checkbox",
            //     displayLabelID: "EXTERNALLY_MANAGED",
            //     isVisible: true,
            //     isReadOnly: true,
            //     dataSourceName: "manageIndenturedSelectedRow",
            //     bindValue: "",

            // },
            {
                "id":             36,
                "elementType":    "input",
                "displayLabelID": "SOFTWARE_VERSION",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.manageIndenturedSelectedRow(),
                "bindValue":      "softwareVersion",

            },
            // {
            //     id: 37,
            //     elementType: "input",
            //     displayLabelID: "PART_CRITICALITY_CODE",
            //     isVisible: true,
            //     isReadOnly: true,
            //     dataSourceName: "manageIndenturedSelectedRow",
            //     bindValue: "",

            // },
            {
                "id":             38,
                "elementType":    "input",
                "displayLabelID": "BUILD_COMMENT",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.manageIndenturedSelectedRow(),
                "bindValue":      "buildComment",

            },
            {
                "id":             39,
                "elementType":    "input",
                "displayLabelID": "DRAWING_REVISION",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.manageIndenturedSelectedRow(),
                "bindValue":      "drawingRev",

            },
            {
                "id":             40,
                "elementType":    "input",
                "displayLabelID": "DRAWING_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.manageIndenturedSelectedRow(),
                "bindValue":      "drawingNumber",

            },
            {
                "id":             41,
                "elementType":    "input",
                "displayLabelID": "SUPPLIER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.manageIndenturedSelectedRow(),
                "bindValue":      "supplier",

            },
            {
                "id":             42,
                "elementType":    "input",
                "displayLabelID": "FAI_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.manageIndenturedSelectedRow(),
                "bindValue":      "faiNumber",

            },
            {
                "id":             43,
                "elementType":    "input",
                "displayLabelID": "PLANNER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.manageIndenturedSelectedRow(),
                "bindValue":      "partPlanner",

            },
            {
                "id":             44,
                "elementType":    "input",
                "displayLabelID": "PHANTOM_NEXT_ASSEMBLY",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.manageIndenturedSelectedRow(),
                "bindValue":      "phantomNextAssembly",

            },
            {
                "id":             45,
                "elementType":    "input",
                "displayLabelID": "ECP_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.manageIndenturedSelectedRow(),
                "bindValue":      "ecpNumber",

            }
    ]);
    }

    dataModified() : void {
        this.domain.isConfigUpdating = true;
    }

    updateMemoText(text: string) : void {
        this.memoText.update(m => ({ ...m, text }));
        this.memoTextEdited.set(true);
        this.dataModified();
    }

    updateDmWhereUsedList(): void {
        const currentSettings = this.serialAssignAttachment().settings();
        this.serialAssignAttachSettings.set({
            ...currentSettings,
            prevAttachGrp: currentSettings.attachmentGrp,
            attachmentGrp: this.manageIndenturedConfig().custSnAttachmentGrp
        });

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.serialAssignAttachSettings()!],
            this.serialAssignAttachment().attachmentService,
            this.serialAssignAttachment().lang()
        );
    }
}

