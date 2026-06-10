import { Component, OnDestroy, OnInit, viewChild, signal, ChangeDetectionStrategy } from '@angular/core';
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
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    CommonModule,
    DxHtmlEditorModule,
    FormsModule
  ],
})
export class CaLetter extends BaseComponentController implements OnInit, OnDestroy {
  closeLoading = signal<boolean>(false);
  introLoading = signal<boolean>(false);
  complimentaryCloseList: string[] = [ 'Sincerely', 'Respectfully' ];
  currentSelectedRecord = signal<CaLetterRecordType>({});
  recordEdited = signal<boolean>(false);
  isScreenReadOnly = signal<boolean>(false);
  caLetterList = signal<CaLetterRecordType[]>([]);
  currentSelectedRecordIndex = signal<number>(0);

  introHtmlEditorComponent = viewChild<DxHtmlEditorComponent>("introHtmlEditor");
  closeHtmlEditorComponent = viewChild<DxHtmlEditorComponent>("closeHtmlEditor");

  constructor(private caLetterService: CaLetterService, angularDataService: AngularDataService,
    navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
    super("caLetter", angularDataService, navigationService, null, tipSharedService, router);
    this.isScreenReadOnly.set(!(this.userData.menuAccessMap.CAfrmCaLetter416 && this.userData.menuAccessMap.CAfrmCaLetter416.accessType === 'E'));
    this.currentSelectedRecordIndex.set(0);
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
            let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.caLetterList.set(data.caLetterList);
            let defaultCaLetter = [ 'LTRESPONSE', 'LTACTION' ];
            defaultCaLetter.forEach(item => {
                if (this.caLetterList().findIndex(item2 => (item2.configName === item && item2.businessUnit === curBusinessUnit) ) === -1) {
                    this.createNewCaLetter(item);
                }
            });
            this.currentSelectedRecordIndex.set(0);
            this.setRecord();
            this.loadCaLetterIndroductionText();
            this.loadCaLetterCloseText();
        }
    });
  }

  loadCaLetterIndroductionText() {
    const record = this.currentSelectedRecord();
    if (record && record.introMtsn) {
        let caLetterintroTextRequestDto: MemoRequestDTO = {
            "moduleType":   "CA",
            "rStatus":      "A",
            "mtsn":         record.introMtsn,
            "businessUnit": record.businessUnit
        };
        if (caLetterintroTextRequestDto.mtsn != null && caLetterintroTextRequestDto.mtsn !== 0) {
            this.caLetterService.getMemoText( caLetterintroTextRequestDto ).subscribe( data => {
                if (data.message) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.introLoading.set(true);
                    this.currentSelectedRecord.update(r => ({...r, introTextUpdated: false, introText: data.memoHtml}));
                    setTimeout(() => {
                        this.introLoading.set(false);
                    }, 300);
                }
            });
        }
    } else {
        this.currentSelectedRecord.update(r => ({...r, introTextUpdated: false, introText: ''}));
    }
  }

  loadCaLetterCloseText() {
    const record = this.currentSelectedRecord();
    if (record && record.closeMtsn) {
        let caLetterCloseTextRequestDto: MemoRequestDTO = {
            "moduleType":   "CA",
            "rStatus":      "A",
            "mtsn":         record.closeMtsn,
            "businessUnit": record.businessUnit
        };
        if (caLetterCloseTextRequestDto.mtsn != null && caLetterCloseTextRequestDto.mtsn !== 0) {
            this.caLetterService.getMemoText( caLetterCloseTextRequestDto ).subscribe( data => {
                if (data.message) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.closeLoading.set(true);
                    this.currentSelectedRecord.update(r => ({...r, closeTextUpdated: false, closeText: data.memoHtml}));
                    setTimeout(() => {
                        this.closeLoading.set(false);
                    }, 300);
                }
            });
        }
    } else {
        this.currentSelectedRecord.update(r => ({...r, closeTextUpdated: false, closeText: ''}));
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
            let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.caLetterList.update(list => [...list, data.caLetterRecord]);
            if (this.currentSelectedRecord() == null) {
                this.currentSelectedRecord.set(lodash.cloneDeep(this.caLetterList()[this.currentSelectedRecordIndex()]));
                this.recordEdited.set(false);
            }
        }
    });
  }

  saveChanges() {
    const record = this.currentSelectedRecord();
    let params: CaLetterUpdateSaveRequestDTO = {
        "caLetterRecord": record,
        "businessUnit":   record.businessUnit,
        "isNew":          false
    };

    this.caLetterService.updateSaveCaLetterRecord(params).subscribe(data => {
        if (data.message) {
            let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            const index = this.currentSelectedRecordIndex();
            this.caLetterList.update(list => {
                const newList = [...list];
                newList[index] = data.caLetterRecord;
                return newList;
            });
            this.currentSelectedRecord.set(lodash.cloneDeep(this.caLetterList()[index]));
            this.recordEdited.set(false);
            this.loadCaLetterCloseText();
            this.loadCaLetterIndroductionText();
        }
    });
  }

  dataModified() {
    this.recordEdited.set(true);
  }

  cancelChanges() {
    this.recordEdited.set(false);
    const index = this.currentSelectedRecordIndex();
    this.currentSelectedRecord.set(lodash.cloneDeep(this.caLetterList()[index]));
    this.loadCaLetterIndroductionText();
    this.loadCaLetterCloseText();
  }

  setRecord() {
    const index = this.currentSelectedRecordIndex();
    this.currentSelectedRecord.set(lodash.cloneDeep(this.caLetterList()[index]));
    const record = this.currentSelectedRecord();
    this.isScreenReadOnly.set(!(this.userData.menuAccessMap.CAfrmCaLetter416 && this.userData.menuAccessMap.CAfrmCaLetter416.accessType === 'E'
     && this.userData.businessUnit === record.businessUnit));
    this.loadCaLetterIndroductionText();
    this.loadCaLetterCloseText();
  }

  firstRecord() {
    const list = this.caLetterList();
    if (list && list.length > 1) {
        this.currentSelectedRecordIndex.set(0);
        this.setRecord();
    }
  }

  prevRecord() {
    const list = this.caLetterList();
    const index = this.currentSelectedRecordIndex();
    if (list && list.length > 1 && index > 0) {
        this.currentSelectedRecordIndex.set(index - 1);
        this.setRecord();
    }
  }

  nextRecord() {
    const list = this.caLetterList();
    const index = this.currentSelectedRecordIndex();
    if (list && list.length > 1 && index < list.length - 1) {
        this.currentSelectedRecordIndex.set(index + 1);
        this.setRecord();
    }
  }

  lastRecord() {
    const list = this.caLetterList();
    if (list && list.length > 1) {
        this.currentSelectedRecordIndex.set(list.length - 1);
        this.setRecord();
    }
  }

  allowPrev() {
    const list = this.caLetterList();
    const index = this.currentSelectedRecordIndex();
    return ( list && index > 0 && !this.recordEdited());
  }

  allowNext() {
    const list = this.caLetterList();
    const index = this.currentSelectedRecordIndex();
    return ( list && index < ( list.length - 1 ) && !this.recordEdited() ) ;
  }

  checkShouldPreventStateChange() {
    return this.recordEdited();
  }

  getEditorConfigForIntro() {
    let editorConfig = getDefaultHtmlEditorConfig();
    editorConfig.height = 350;
    editorConfig.onContentReady = (e) => {
        let instance = e.component;
        let quillInstane = instance.getQuillInstance();
        quillInstane.on('text-change', (delta, oldDelta, source) => {
            if (source === 'user') {
                this.currentSelectedRecord.update(r => ({...r, introTextUpdated: true}));
                this.dataModified();
            }
        });
        removeFontOnPasteFromHtml(quillInstane);
    }
    const component = this.introHtmlEditorComponent();
    if (component) {
        setHtmlConfigToComponent(component, editorConfig);
    }
  }

  getEditorConfigForClose() {
    let editorConfig = getDefaultHtmlEditorConfig();
    editorConfig.height = 350;
    editorConfig.onContentReady = (e) => {
        let instance = e.component;
        let quillInstane = instance.getQuillInstance();
        quillInstane.on('text-change', (delta, oldDelta, source) => {
            if (source === 'user') {
                this.currentSelectedRecord.update(r => ({...r, closeTextUpdated: true}));
                this.dataModified();
            }
        });
        removeFontOnPasteFromHtml(quillInstane);
    }
    const component = this.closeHtmlEditorComponent();
    if (component) {
        setHtmlConfigToComponent(component, editorConfig);
    }
  }

  cleanup(eventType, transitionInfo?) {
    // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
    switch (eventType) {
        case "stateChange":
            super.cleanup()
            // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
            if (this.recordEdited() && transitionInfo.goingToState !== transitionInfo.leavingState) {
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

  // Helper methods for template bindings
  updateRecordProperty(property: string, value: any): void {
    this.currentSelectedRecord.update(r => ({...r, [property]: value}));
  }

  updateIntroText(value: string): void {
    this.currentSelectedRecord.update(r => ({...r, introText: value}));
  }

  updateCloseText(value: string): void {
    this.currentSelectedRecord.update(r => ({...r, closeText: value}));
  }
}
