import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { ChLetterTypeCommonController } from "../chLetterTypeCommon.controller";
import { ChLetterTypeDomain } from "../chLetterType.domain";
import { ChLetterTypeClosingService } from "./chLetterTypeClosing.service";
import { DxHtmlEditorComponent } from "devextreme-angular";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";

@Component({
    selector: 'ch-letter-type-closing',
    templateUrl: './chLetterTypeClosing.html',
})

export class ChLetterTypeClosing extends ChLetterTypeCommonController implements OnInit, OnDestroy, AfterViewInit{
    chLetterTypeClosingService: ChLetterTypeClosingService;
    dataService: DataService;
    domain: ChLetterTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    memoLoading: boolean;
    memoText: any;

    @ViewChild("htmlEditor") htmlEditor: DxHtmlEditorComponent;

    constructor(chLetterTypeClosingService: ChLetterTypeClosingService, dataService: DataService, chLetterTypeDomain: ChLetterTypeDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("chLetterTypeClosing", dataService, uiRouter, chLetterTypeDomain, tipSharedService);
        this.chLetterTypeClosingService = chLetterTypeClosingService;
        this.dataService = dataService;
        this.domain = chLetterTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;

        this.loadAllMemoText();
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