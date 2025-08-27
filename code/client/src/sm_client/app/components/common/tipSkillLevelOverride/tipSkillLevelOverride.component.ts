'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { OnInit, AfterViewInit, Component, ElementRef, Input, Output, ViewChild, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { makeModalResizableAndDraggable, showModal, hideModal } from '../../../utils/htmlComponentUtils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../enums-angular';
import { TipSkillLevelOverrideService } from './tipSkillLevelOverride.service';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { GSkillLevelOverride } from 'src/sm_client/app/common/dataservice/domain/gSkillLevelOverride.model';
import { Enums } from '../enums-angular';

const USER = new WeakMap();

@Component({
  selector: 'tip-skill-level-override',
  templateUrl: './tipSkillLevelOverride.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent,
        TipAttachmentBarComponent
    ]
})
export class TipSkillLevelOverrideComponent implements OnInit, AfterViewInit {
    @Input() lang: any;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild("skillLevelOverrideAttachment") skillLevelOverrideAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("skillLevelOverride") skillLevelOverrideComponent: ElementRef;
    tipSkillLevelOverrideService: TipSkillLevelOverrideService;
    skillLevelOverrideListGridContainer: string;
    skillLevelOverrideGenericName: string;
    skillLevelOverrideListGridConfig: TipGridConfig<any>;
    skillLevelOverrideAttachSettings?: TipAttachmentSettings;
    skillLevelOverrideGridDataSource: TipGridDataSource<any>;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    vari: any[];
    skillLevelOverrideListGridData: GSkillLevelOverride[];
    userData: any;
    moduleType: string;
    moduleType2: string;
    sn: number;
    enums: Enums;

    constructor(tipSkillLevelOverrideService: TipSkillLevelOverrideService, angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.angularDataService = angularDataService;
		this.angularDataService = angularDataService;
		this.messageDialogBoxService = messageDialogBoxService;
        this.tipSkillLevelOverrideService = tipSkillLevelOverrideService;
        USER.set(this, angularDataService.getUser());

        this.skillLevelOverrideListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SKILL_LEVEL_OVERRIDE_LIST_GRID_CONTAINER;
        this.skillLevelOverrideGenericName = GRID_CONTAINERS_GENERIC_NAMES.SKILL_LEVEL_OVERRIDE_GENERIC_NAME;

        this.initAttachmentBars();
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        this.userData = this.angularDataService.getUser().getUserData();
    }

    ngAfterViewInit(): void {
        makeModalResizableAndDraggable(this.skillLevelOverrideComponent.nativeElement);
        this.initialize();
    }

    initialize() {
        this.skillLevelOverrideListGridConfig = this.getSkillLevelOverrideListGridConfig();
        this.skillLevelOverrideListGridData = [];
    }

    setup (moduleType, moduleType2, sn) {
        this.moduleType = moduleType;
        this.moduleType2 = moduleType2;
        this.sn = sn;
        this.initAttachmentBars();
        this.loadData();
        showModal(this.skillLevelOverrideComponent.nativeElement);
    }

    loadData() {
        this.skillLevelOverrideListGridData = [];
        let params = {
            "moduleType": this.moduleType,
            "sn": this.sn,
            "businessUnit": this.userData.businessUnit
        };

        this.tipSkillLevelOverrideService.getGSkillLevelOverrideList(params).subscribe(data => {
            if (data?.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(this.vari[0][warningMessage] ? this.vari[0][warningMessage] : warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.skillLevelOverrideListGridData = data?.gSkillLevelOverrideList;
                for (let item of this.skillLevelOverrideListGridData) {
                    if (item.overrideMtsn) {
                        let params1 = {
                            "moduleType": this.moduleType2,
                            "rStatus": "A",
                            "mtsn": item.overrideMtsn,
                            "businessUnit": item.businessUnit
                        };
                        this.tipSkillLevelOverrideService.getMemoText(params1).subscribe(data => {
                            item.overrideText = data?.text;
                        });
                    } else {
                        item.overrideText = '';
                    }
                }
            }
        });
    }

    getSkillLevelOverrideListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.skillLevelOverrideListGridContainer);
        gridConfig.columns = this.tipSkillLevelOverrideService.getListGridColumns(this.lang);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig['bindingOptions'] =  {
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

            let selectedRows = e.component.getSelectedRowsData();
            if (selectedRows && selectedRows.length > 0) {
                e.component.selectRows(selectedRows[0], false);
            } else {
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig['onSelectionChanged'] = (e) => {
            let row = e.selectedRowsData[0];
            if ( row && this.skillLevelOverrideAttachSettings) {
                this.skillLevelOverrideAttachSettings.attachmentGrp = row.overrideAttachmentGrp;
            }
        };
        return gridConfig;
    }

    initAttachmentBars() {
        this.skillLevelOverrideAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          this.moduleType2,
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.skillLevelOverrideAttachSettings);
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
 
    getUser() {
        return USER.get(this);
    }

    okClicked() {
        hideModal(this.skillLevelOverrideComponent.nativeElement);
    }

    openSkillLevelOverride(moduleType?: string, moduleType2?: string, sn?: number) {
        this.setup(moduleType, moduleType2, sn);
    }

}// Missing CommonModule export
