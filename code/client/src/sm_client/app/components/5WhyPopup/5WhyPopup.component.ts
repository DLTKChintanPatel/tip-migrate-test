
import { AfterViewInit, Component, OnInit, ViewChild, Input, EventEmitter, Output } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { Popup5WhyService } from './5WhyPopup.service';
import { MESSAGE_DIALOG_BOX } from '../common/enums-angular';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from '../../utils/dxUtils/dxHtmlUtils';
import { tcmHostInventoryState } from '../temperatureControlledMaterial/tcmHostInventory/tcmHostInventory.state';
import { Get5WhyPopupRequestDTO } from '../../common/dataservice/dto/get5WhyPopupRequestDTO.model';
import { Common5WhyPopupResponseDTO } from '../../common/dataservice/dto/common5WhyPopupResponseDTO.model';
import { isNullOrEmpty } from '../../utils/objectUtils';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { WhyPopUpAuditComponent } from '../5WhyPopupAudit/5whyauditTrail.component';

@Component({
    selector: 'tip-5why-popup',
    templateUrl: './5WhyPopup.html'
})
export class Popup5WhyComponent implements OnInit, AfterViewInit {
    @Input() lang: any;
    @Input() modalTitle: string;
    @Input() moduleType: any;
    angularDataService: AngularDataService;
    userData: any;
    name: string;
    popup5WhyData: Common5WhyPopupResponseDTO;
    screenIsViewOnly: boolean = false;
    @ViewChild('5WhyHTMLEditor1') fiveWhyHTMLEditor1: DxHtmlEditorComponent;
    @ViewChild('5WhyHTMLEditor2') fiveWhyHTMLEditor2: DxHtmlEditorComponent;
    @ViewChild('5WhyHTMLEditor3') fiveWhyHTMLEditor3: DxHtmlEditorComponent;
    @ViewChild('5WhyHTMLEditor4') fiveWhyHTMLEditor4: DxHtmlEditorComponent;
    @ViewChild('5WhyHTMLEditor5') fiveWhyHTMLEditor5: DxHtmlEditorComponent;
    @ViewChild('5WhyRootCauseHTMLEditor') fiveWhyRootCauseHTMLEditor: DxHtmlEditorComponent; 
    auditTrailModal = new LazyLoadedChildHelper<WhyPopUpAuditComponent>();
    @ViewChild(WhyPopUpAuditComponent) set fiveWhyPopUpInit(element: WhyPopUpAuditComponent) {
        this.auditTrailModal.componentSetter(element);
    }
    caRecord: any;
    caLineItem: any;
    record: any;
    lineItem: any;
    moduleSn: number;
    letter: string;
    letterOrd: number;
    isPreview: boolean;
    isRequired: boolean;


    constructor(public popup5WhyService: Popup5WhyService, public tipSharedService: TipSharedService) {   
        this.angularDataService = tipSharedService.angularDataService;
        this.name = 'popup5Why';
    }
    
    ngOnInit(): void {
        this.userData = this.angularDataService.getUser().getUserData();
        this.screenIsViewOnly = false;
        this.initialize();
    }
    
    ngAfterViewInit(): void {
        this.setFiveWhyHTMLEditor1();
        this.setFiveWhyHTMLEditor2();
        this.setFiveWhyHTMLEditor3();
        this.setFiveWhyHTMLEditor4();
        this.setFiveWhyHTMLEditor5();
        this.setFiveWhyRootCauseHTMLEditor();
    }

    initialize() {
        this.popup5WhyData = {};
    }

    clickPopup5WhyOkFunction() {
        if (this.isPreview || !this.popUpDataEdited()) {
            hideModal('#popup5WhyForm');
        } else {
            let params: Common5WhyPopupResponseDTO = this.prepareParamsFor5WhyOkFunction();
            this.popup5WhyService.save5WhyPopupData(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    hideModal('#popup5WhyForm');
                }
            });
        }
    }

    popUpDataEdited() {
        return this.popup5WhyData.fiveWhyText1Revised
        || this.popup5WhyData.fiveWhyText2Revised
        || this.popup5WhyData.fiveWhyText3Revised
        || this.popup5WhyData.fiveWhyText4Revised
        || this.popup5WhyData.fiveWhyText5Revised
        || this.popup5WhyData.rootCauseTextRevised

    }

    prepareParamsFor5WhyOkFunction() {
        return {
            businessUnit: this.record.businessUnit, 
            module5WhyPopupPk: this.popup5WhyData.module5WhyPopupPk ? this.popup5WhyData.module5WhyPopupPk : 0,
            moduleType: this.moduleType,
            letter: this.letter,
            modulesn: this.moduleSn,
            letterOrd: this.letterOrd,
            rstatus: "A",
            rootCauseMtsn: this.popup5WhyData.rootCauseMtsn ? this.popup5WhyData.rootCauseMtsn : 0,
            why1Mtsn: this.popup5WhyData.why1Mtsn ? this.popup5WhyData.why1Mtsn : 0,
            why2Mtsn: this.popup5WhyData.why2Mtsn ? this.popup5WhyData.why2Mtsn : 0,
            why3Mtsn: this.popup5WhyData.why3Mtsn ? this.popup5WhyData.why3Mtsn : 0,
            why4Mtsn: this.popup5WhyData.why4Mtsn ? this.popup5WhyData.why4Mtsn : 0,
            why5Mtsn: this.popup5WhyData.why5Mtsn ? this.popup5WhyData.why5Mtsn : 0,
            fiveWhyText1: this.popup5WhyData.fiveWhyText1 ? this.popup5WhyData.fiveWhyText1: null,
            fiveWhyText2: this.popup5WhyData.fiveWhyText2 ? this.popup5WhyData.fiveWhyText2: null,
            fiveWhyText3: this.popup5WhyData.fiveWhyText3 ? this.popup5WhyData.fiveWhyText3: null,
            fiveWhyText4: this.popup5WhyData.fiveWhyText4 ? this.popup5WhyData.fiveWhyText4: null,
            fiveWhyText5: this.popup5WhyData.fiveWhyText5 ? this.popup5WhyData.fiveWhyText5: null,
            rootCauseText: this.popup5WhyData.rootCauseText ? this.popup5WhyData.rootCauseText: null,
            revision: this.popup5WhyData.revision,
            fiveWhyText1Revised: this.popup5WhyData.fiveWhyText1Revised ? this.popup5WhyData.fiveWhyText1Revised: null,
            fiveWhyText2Revised: this.popup5WhyData.fiveWhyText2Revised ? this.popup5WhyData.fiveWhyText2Revised: null,
            fiveWhyText3Revised: this.popup5WhyData.fiveWhyText3Revised ? this.popup5WhyData.fiveWhyText3Revised: null,
            fiveWhyText4Revised: this.popup5WhyData.fiveWhyText4Revised ? this.popup5WhyData.fiveWhyText4Revised: null,
            fiveWhyText5Revised: this.popup5WhyData.fiveWhyText5Revised ? this.popup5WhyData.fiveWhyText5Revised: null,
            rootCauseTextRevised: this.popup5WhyData.rootCauseTextRevised ? this.popup5WhyData.rootCauseTextRevised: null,
        };
    }

    showWarningMessage(msg: string) {        
        return this.tipSharedService.messageDialogBoxService.show(this.lang[msg] ? this.lang[msg] : msg, MESSAGE_DIALOG_BOX.OK);
    }

    getPopupData() {
        let params: Get5WhyPopupRequestDTO = {
            "modulesn":         this.moduleSn,
            "businessUnit": this.record.businessUnit, 
            "letter": this.letter,
            "moduleName": this.moduleType,
            "fromAuditTrail": false, 
            "rStatus": "A"
        };

        this.popup5WhyService.get5WhyPopupData(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.popup5WhyData = data.whyPopUPList[0]? data.whyPopUPList[0] : {};
            }
        });
    }

    openPopup5Why(params?: {screenIsViewOnly: boolean, moduleSn?: number, letter?: string
    ,record?: any, lineItem?: any, isPreview?: boolean, isRequired?: boolean}) {
        this.screenIsViewOnly = params.screenIsViewOnly;
        this.moduleSn = params.moduleSn;
        this.letter = params.letter ? params.letter.charAt(0) : null;
        this.record = params.record;
        this.lineItem = params.lineItem;
        this.letterOrd = params.letter ? params.letter.charCodeAt(0) : 0;
        this.isPreview = params.isPreview;
        this.isRequired = params.isRequired;
        if (!this.isPreview) {
            this.getPopupData();
        }
        
        setTimeout(() => {
            showModal('#popup5WhyForm');
        }, 0);
    }

    setFiveWhyHTMLEditor1() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 100;
        editorConfig.readOnly = false;
                editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.popup5WhyData.fiveWhyText1Revised = true;
                }
            });
        };
        setHtmlConfigToComponent(this.fiveWhyHTMLEditor1, editorConfig);
    }

    setFiveWhyHTMLEditor2() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 100;
        editorConfig.readOnly = false;
                editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.popup5WhyData.fiveWhyText2Revised = true;
                }
            });
        };
        setHtmlConfigToComponent(this.fiveWhyHTMLEditor2, editorConfig);
    }

    setFiveWhyHTMLEditor3() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 100;
        editorConfig.readOnly = false;
                editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.popup5WhyData.fiveWhyText3Revised = true;
                }
            });
        };
        setHtmlConfigToComponent(this.fiveWhyHTMLEditor3, editorConfig);
    }

    setFiveWhyHTMLEditor4() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 100;
        editorConfig.readOnly = false;
                editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.popup5WhyData.fiveWhyText4Revised = true;
                }
            });
        };
        setHtmlConfigToComponent(this.fiveWhyHTMLEditor4, editorConfig);
    }

    setFiveWhyHTMLEditor5() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 100;
        editorConfig.readOnly = false;
                editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.popup5WhyData.fiveWhyText5Revised = true;
                }
            });
        };
        setHtmlConfigToComponent(this.fiveWhyHTMLEditor5, editorConfig);
    }

    setFiveWhyRootCauseHTMLEditor() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 100;
        editorConfig.readOnly = false;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.popup5WhyData.rootCauseTextRevised = true;
                }
            });
        };
        setHtmlConfigToComponent(this.fiveWhyRootCauseHTMLEditor, editorConfig);
    }

    clickPopup5WhyCancelFunction() {
        this.popup5WhyData.rootCauseTextRevised = false;
        this.popup5WhyData.fiveWhyText1Revised = false;
        this.popup5WhyData.fiveWhyText2Revised = false;
        this.popup5WhyData.fiveWhyText3Revised = false;
        this.popup5WhyData.fiveWhyText4Revised = false;
        this.popup5WhyData.fiveWhyText5Revised = false;
    }

    clickAudit() {
        let params: any = {
            "modulesn":         this.moduleSn,
            "businessUnit":  this.record?.businessUnit, 
            "letter": this.letter,
            "moduleName": this.moduleType,
            "isPreview" : this.isPreview,
        };
        this.auditTrailModal.loadComponent().then((element) => {
            element.showAuditTrail(params);
        });
    }

    deletePopupData(moduleSn: number, businessUnit: string, letter: string, moduleName: string) {
        let params: Get5WhyPopupRequestDTO = {
            "modulesn":         moduleSn,
            "businessUnit": businessUnit, 
            "letter": letter,
            "moduleName": moduleName,
            "fromAuditTrail": false
        };
        this.popup5WhyService.delete5WhyPopupData(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            }
        });
    }
}
