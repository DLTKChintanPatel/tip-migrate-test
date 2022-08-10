import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { ChLetterTypeCommonController } from "../chLetterTypeCommon.controller";
import { ChLetterTypeDomain } from "../chLetterType.domain";
import { ChLetterTypeIntroductionService } from "./chLetterTypeIntroduction.service";
import { triStateCheckBoxToggled } from "src/sm_client/app/utils/dxUtils/dxCheckboxUtils";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { DxHtmlEditorComponent } from "devextreme-angular";

@Component({
    selector: 'ch-letter-type-introduction',
    templateUrl: './chLetterTypeIntroduction.html',
})

export class ChLetterTypeIntroduction extends ChLetterTypeCommonController implements OnInit, OnDestroy, AfterViewInit{
    chLetterTypeIntroductionService: ChLetterTypeIntroductionService;
    dataService: DataService;
    domain: ChLetterTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    memoLoading: boolean;
    memoText: string;

    @ViewChild("htmlEditor") htmlEditor: DxHtmlEditorComponent;

    constructor(chLetterTypeIntroductionService: ChLetterTypeIntroductionService, dataService: DataService, chLetterTypeDomain: ChLetterTypeDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("chLetterTypeIntroduction", dataService, uiRouter, chLetterTypeDomain, tipSharedService);
        this.chLetterTypeIntroductionService = chLetterTypeIntroductionService;
        this.dataService = dataService;
        this.domain = chLetterTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    
    ngAfterViewInit() : void {
        this.setEditorConfig();
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    if(!this.memoLoading) {
                        this.valueChanged();
                    }
                }
            });
        };
        setHtmlConfigToComponent(this.htmlEditor, editorConfig);
    }

    setCommentsElement(memoHtml: string) {
        this.memoLoading = true;
        this.memoText = memoHtml;
        setTimeout(() => {
            this.memoLoading = false;
        }, 300);
    }

    loadAllMemoText() {
        
    }

}