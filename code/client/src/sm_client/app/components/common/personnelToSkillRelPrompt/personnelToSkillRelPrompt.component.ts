// LINT_TAG 2E6C0E5B563ADB6F8E030425FD5D04ED6FD6528D69C281A53D09954312BC6B40
'use strict';
import { AfterViewInit, Component, ElementRef, Input, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// TODO: Fix hlog import - import $log from "hlog";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { hideModal, makeModalResizableAndDraggable, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { map } from 'rxjs/operators';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { MESSAGE_DIALOG_BOX } from '../enums-angular';
import { SkillRelationListByPersonnelCommonRequestDTO } from 'src/sm_client/app/common/dataservice/dto/skillRelationListByPersonnelCommonRequestDTO.model';
import { TmPersonnelDTO } from 'src/sm_client/app/common/dataservice/dto/tmPersonnelDTO.model';
import { getVariMessage } from 'src/sm_client/app/utils/tipUtils';
import { SkillRelationRecord } from 'src/sm_client/app/common/dataservice/dto/skillRelationRecord.model';

@Component({
    selector: 'tip-personnel-to-skill-rel-prompt',
    templateUrl: './personneltoskillrelprompt.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent
    ]
})
export class PersonnelToSkillRelPromptComponent implements AfterViewInit  {
    @Input() vari: any;
    @ViewChild('personnelToSkillRelationRelUpdatePrompt') personnelToSkillRelationRelUpdatePrompt: ElementRef; 
    @ViewChild(GridComponent) materialExpirationWarningMessageGridComponent: GridComponent;
    name: string;
    tipSharedService: TipSharedService;
    skillRelationListGridContainer: string;
    skillRelationListGridConfig: TipGridConfig<SkillRelationRecord>;
    skillRelationListGridData: SkillRelationRecord[];
    updateType: string;
    includeHistory: boolean;
    businessUnit: string;
    pisn: number;
    currentLoginId: string;
    updatedLoginId: string;
    currentPersonnelId: string;
    updatedPersonnelId: string;
    
    constructor(tipSharedService: TipSharedService) {
        this.tipSharedService = tipSharedService;
        this.name = 'personnelToSkillRelPrompt';
        this.skillRelationListGridContainer = 'skillRelationListGridContainer';
        this.skillRelationListGridData = [];
    }

    ngAfterViewInit(): void {
        this.initialize();
    }

    initialize() {
        makeModalResizableAndDraggable(this.personnelToSkillRelationRelUpdatePrompt.nativeElement);
        this.skillRelationListGridConfig = this.getSkillRelationListGridConfig();
    }

    getSkillRelationListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.skillRelationListGridContainer);   //Load default config from Grid Component
        gridConfig['columns'] = this.getSkillRelationListGridColumns();
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
        };
        return gridConfig;
    }

    getSkillRelationListGridColumns(): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   this.vari[0]['SKILL_LEVEL'],
            },
            {
                "alignment": 'center',
                "dataField": 'skillReq',
                "caption":   this.vari[0]['SKILL_REQUIRED'],
            },
            {
                "alignment": 'center',
                "dataField": 'skillDesc',
                "caption":   this.vari[0]['DESCRIPTION'],
            },
            {
                "alignment": 'center',
                "dataField": 'dateSkillObtained',
                "caption":   this.vari[0]['DATE_SKILL_OBTAINED'],
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'dateSkillExpires',
                "dataType":  'date',
                "caption":   this.vari[0]['DATE_SKILL_EXPIRES'],
            },
            {
                "alignment": 'center',
                "dataField": 'dateExtended',
                "dataType":  'date',
                "caption":   this.vari[0]['DATE_EXTENDED'],
            },
            {
                "alignment": 'center',
                "dataField": 'reasonModified',
                "caption":   this.vari[0]['REASON_FOR_REVISION'],
            },
            {
                "alignment": 'center',
                "dataField": 'testScore',
                "caption":   this.vari[0]['TEST_SCORE'],
            },
            {
                "alignment": 'center',
                "dataField": 'dateTested',
                "dataType":  'date',
                "caption":   this.vari[0]['DATE_TESTED'],
            },
            {
                "alignment": 'center',
                "dataField": 'testResult',
                "caption":   this.vari[0]['TEST_RESULT'],
            }
        ];
        return columns;
    }

    updateRelation() {
        if (this.updateType == "U") {
            let params: SkillRelationListByPersonnelCommonRequestDTO = {
                "businessUnit":   this.businessUnit,
                "pisn":           this.pisn,
                "loginId":        this.currentLoginId,
                "includeHistory": this.includeHistory,
                "newLoginId":     this.updatedLoginId
            };
            this.tipSharedService.angularDataService.updatePersonnelToSkillRealtionByPrompt(params)
            .pipe(map(response => response.body))
            .subscribe(data =>{
                if (data.message) {
                    let warningMessage = getVariMessage(this.vari, data.message);
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    hideModal(this.personnelToSkillRelationRelUpdatePrompt.nativeElement);
                }
            });
        } else if (this.updateType == "D") {
            hideModal(this.personnelToSkillRelationRelUpdatePrompt.nativeElement);
        }
    }

    showPersonnelToSkillRelPromptModal(oldRecord: TmPersonnelDTO, newRecord: TmPersonnelDTO) {
        if (oldRecord && newRecord) {
            this.currentLoginId = oldRecord.loginid;
            this.currentPersonnelId = oldRecord.personnelId;
            this.updatedLoginId = newRecord.loginid;
            this.updatedPersonnelId = newRecord.personnelId;
            this.businessUnit = oldRecord.businessUnit;
            this.pisn = oldRecord.pisn;
            this.includeHistory = true;
            if (oldRecord.loginid && oldRecord.businessUnit && oldRecord.pisn > 0) {
                let params: SkillRelationListByPersonnelCommonRequestDTO = {
                    "businessUnit": oldRecord.businessUnit,
                    "loginId":      oldRecord.loginid,
                    "pisn":         oldRecord.pisn
                };
                this.tipSharedService.angularDataService.getSkillLevelListByPersonnelAndLoginId(params)
                .pipe(map(response => response.body))
                .subscribe(data =>{
                    if (data.message) {
                        let warningMessage = getVariMessage(this.vari, data.message);
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.skillRelationListGridData = data.skillRealtionList ? data.skillRealtionList : [];
                        if (this.skillRelationListGridData && this.skillRelationListGridData.length > 0) {
                            this.updateType = "U";
                            showModal(this.personnelToSkillRelationRelUpdatePrompt.nativeElement);
                        }
                    }
                });
            }
        }
    }
}// Missing CommonModule export
