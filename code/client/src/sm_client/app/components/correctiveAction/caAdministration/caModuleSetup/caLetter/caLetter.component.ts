import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';
import * as lodash from 'lodash';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { CaLetterService } from './caLetter.service';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { CaLetterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caLetterRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { CaLetterUpdateSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caLetterUpdateSaveRequestDTO.model';
import { CaLetterDTO } from 'src/sm_client/app/common/dataservice/dto/caLetterDTO.model';

interface CaLetterRecordType extends CaLetterDTO {
  rstatus?: string
};

@Component({
  selector: 'ca-letter',
  templateUrl: './caLetter.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FormsModule
    ],    
})
export class CaLetter extends BaseComponentController implements OnInit, OnDestroy {
  closeLoading: boolean;
  introLoading: boolean;
  complimentaryCloseList: string[] = [ 'Sincerely', 'Respectfully' ];
  currentSelectedRecord: CaLetterRecordType = {};
  recordEdited: boolean;
  isScreenReadOnly: boolean;
  caLetterList: CaLetterRecordType[] = [];
  currentSelectedRecordIndex: number;

  @ViewChild("introHtmlEditor") introHtmlEditorComponent: DxHtmlEditorComponent;
  @ViewChild("closeHtmlEditor") closeHtmlEditorComponent: DxHtmlEditorComponent;
  
  constructor(private caLetterService: CaLetterService, angularDataService: AngularDataService,
    navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
    super("caLetter", angularDataService, navigationService, null, tipSharedService, router);
    this.isScreenReadOnly =  !(this.userData.menuAccessMap.CAfrmCaLetter416 && this.userData.menuAccessMap.CAfrmCaLetter416.accessType == 'E');        
    this.currentSelectedRecordIndex = 0;
  }

  ngOnInit(): void {
    super.onInit();
    this.loadData();
  }

  ngAfterViewInit(): void {
    this.getEditorConfigForIntro();
    this.getEditorConfigForClose();
  }

  ngOnDestroy(): void {
    super.onDestroy();
  }

  loadData() {
    let params: CaLetterRequestDTO = {
        "businessUnit": this.userData.businessUnit
    };
    let curBusinessUnit = this.userData.businessUnit;
    this.caLetterService.getCaLetterList(params).subscribe(data => {
        if (data.message) {
            let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.caLetterList = data.caLetterList;
            let defaultCaLetter = [ 'LTRESPONSE', 'LTACTION' ];
            defaultCaLetter.forEach(item => {
                if (this.caLetterList.findIndex(item2 => (item2.configName == item && item2.businessUnit === curBusinessUnit) ) == -1) {
                    this.createNewCaLetter(item);
                }
            });
            this.currentSelectedRecordIndex = 0;
            this.setRecord();
            this.loadCaLetterIndroductionText();
            this.loadCaLetterCloseText();
        }
    });
  }

  loadCaLetterIndroductionText() {
    if (this.currentSelectedRecord && this.currentSelectedRecord.introMtsn) {
        let caLetterintroTextRequestDto: MemoRequestDTO = {
            "moduleType":   "CA",
            "rStatus":      "A",
            "mtsn":         this.currentSelectedRecord.introMtsn,
            "businessUnit": this.currentSelectedRecord.businessUnit
        };
        if (caLetterintroTextRequestDto.mtsn != null && caLetterintroTextRequestDto.mtsn != 0) {
            this.caLetterService.getMemoText( caLetterintroTextRequestDto ).subscribe( data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.introLoading = true;
                    this.currentSelectedRecord.introTextUpdated = false;
                    this.currentSelectedRecord.introText = data.memoHtml;
                    setTimeout(() => {
                        this.introLoading = false;
                    }, 300);
                }
            });
        }
    } else {
        this.currentSelectedRecord.introTextUpdated = false;
        this.currentSelectedRecord.introText = '';
    }
  }

  loadCaLetterCloseText() {
    if (this.currentSelectedRecord && this.currentSelectedRecord.closeMtsn) {
        let caLetterCloseTextRequestDto: MemoRequestDTO = {
            "moduleType":   "CA",
            "rStatus":      "A",
            "mtsn":         this.currentSelectedRecord.closeMtsn,
            "businessUnit": this.currentSelectedRecord.businessUnit
        };
        if (caLetterCloseTextRequestDto.mtsn != null && caLetterCloseTextRequestDto.mtsn != 0) {
            this.caLetterService.getMemoText( caLetterCloseTextRequestDto ).subscribe( data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.closeLoading = true;
                    this.currentSelectedRecord.closeTextUpdated = false;
                    this.currentSelectedRecord.closeText = data.memoHtml;
                    setTimeout(() => {
                        this.closeLoading = false;
                    }, 300);
                }
            });
        }
    } else {
        this.currentSelectedRecord.closeTextUpdated = false;
        this.currentSelectedRecord.closeText = '';
    }
  }

  createNewCaLetter(configName: string) {
    this.saveNewCaLetter({
        "configName":       configName,
        "introMtsn":        0,
        "closeMtsn":        0,
        "businessUnit":     this.userData.businessUnit,
        "introText":        null,
        "introTextUpdated": false,
        "closeText":        null,
        "closeTextUpdated": false
    });
  }

  saveNewCaLetter(config: CaLetterRecordType) {
    let params: CaLetterUpdateSaveRequestDTO = {
        "caLetterRecord": config,
        "businessUnit":   config.businessUnit,
        "isNew":          true
    };

    this.caLetterService.updateSaveCaLetterRecord(params).subscribe(data => {
        if (data.message) {
            let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.caLetterList.push(data.caLetterRecord);
            if (this.currentSelectedRecord == null) {
                this.currentSelectedRecord = lodash.cloneDeep(this.caLetterList[this.currentSelectedRecordIndex]);
                this.recordEdited = false;
            }
        }
    });
  }

  saveChanges() {
    let params: CaLetterUpdateSaveRequestDTO = {
        "caLetterRecord": this.currentSelectedRecord,
        "businessUnit":   this.currentSelectedRecord.businessUnit,
        "isNew":          false
    };

    this.caLetterService.updateSaveCaLetterRecord(params).subscribe(data => {
        if (data.message) {
            let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.caLetterList[this.currentSelectedRecordIndex] = data.caLetterRecord;
            this.currentSelectedRecord = lodash.cloneDeep(this.caLetterList[this.currentSelectedRecordIndex]);
            this.recordEdited = false;
            this.loadCaLetterCloseText();
            this.loadCaLetterIndroductionText();
        }
    });
  }

  dataModified() {
    this.recordEdited = true;
  }

  cancelChanges() {
    this.recordEdited = false;
    this.currentSelectedRecord = lodash.cloneDeep(this.caLetterList[this.currentSelectedRecordIndex]);
    this.loadCaLetterIndroductionText();
    this.loadCaLetterCloseText();
  }

  setRecord() {
    this.currentSelectedRecord = lodash.cloneDeep(this.caLetterList[this.currentSelectedRecordIndex]);
    this.isScreenReadOnly = !(this.userData.menuAccessMap.CAfrmCaLetter416 && this.userData.menuAccessMap.CAfrmCaLetter416.accessType == 'E'
     && this.userData.businessUnit == this.currentSelectedRecord.businessUnit);    
    this.loadCaLetterIndroductionText();
    this.loadCaLetterCloseText();
  }

  firstRecord() {
    if (this.caLetterList && this.caLetterList.length > 1) {
        this.currentSelectedRecordIndex = 0;
        this.setRecord();
    }
  }

  prevRecord() {
    if (this.caLetterList && this.caLetterList.length > 1 && this.currentSelectedRecordIndex > 0) {
        this.currentSelectedRecordIndex--;
        this.setRecord();
    }
  }

  nextRecord() {
    if (this.caLetterList && this.caLetterList.length > 1 && this.currentSelectedRecordIndex < this.caLetterList.length - 1) {
        this.currentSelectedRecordIndex++;
        this.setRecord();
    }
  }

  lastRecord() {
    if (this.caLetterList && this.caLetterList.length > 1) {
        this.currentSelectedRecordIndex = this.caLetterList.length - 1;
        this.setRecord();
    }
  }

  allowPrev() {
    return ( this.caLetterList && this.currentSelectedRecordIndex > 0 && !this.recordEdited);
  }

  allowNext() {
    return ( this.caLetterList && this.currentSelectedRecordIndex < ( this.caLetterList.length - 1 ) && !this.recordEdited ) ;
  }

  checkShouldPreventStateChange() {
    return this.recordEdited;
  }

  getEditorConfigForIntro() {
    let editorConfig = getDefaultHtmlEditorConfig();
    editorConfig.height = 350;
    editorConfig.onContentReady = (e) => {
        let instance = e.component;
        let quillInstane = instance.getQuillInstance();
        quillInstane.on('text-change', (delta, oldDelta, source) => {
            if (source == 'user') {
                this.currentSelectedRecord.introTextUpdated = true;
                this.dataModified();
            }
        });
        removeFontOnPasteFromHtml(quillInstane);
    }
    setHtmlConfigToComponent(this.introHtmlEditorComponent, editorConfig);
  }

  getEditorConfigForClose() {
    let editorConfig = getDefaultHtmlEditorConfig();
    editorConfig.height = 350;
    editorConfig.onContentReady = (e) => {
        let instance = e.component;
        let quillInstane = instance.getQuillInstance();
        quillInstane.on('text-change', (delta, oldDelta, source) => {
            if (source == 'user') {
                this.currentSelectedRecord.closeTextUpdated = true;
                this.dataModified();
            }
        });
        removeFontOnPasteFromHtml(quillInstane);
    }
    setHtmlConfigToComponent(this.closeHtmlEditorComponent, editorConfig);
  }

  cleanup(eventType, transitionInfo?) {
    // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
    switch (eventType) {
        case "stateChange":
            super.cleanup()
            // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
            if (this.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                let warningMessage = this.vari[0].SAVE_DATA_WARNING;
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
}
