import { AfterViewInit, ChangeDetectorRef, Component, DoCheck, EventEmitter, Input, OnChanges, OnInit, Output, QueryList, ViewChild, ViewChildren } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';import BaseComponentController from "../../baseComponent.controller";
import { SfeTipQaUiElement } from "../../shopFloorExecution/shopFloorExecution.types";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import * as lodash from 'lodash';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { TipQaUiComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component';

@Component({
    selector: "spec-inst-with-data-segments",
    templateUrl: "./specInstWithDataSegments.html",
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        TipQaUiComponent
    ],    
})
export class SpecInstWithDataSegmentsComponent extends BaseComponentController implements OnInit, AfterViewInit {

    @Input() customElementList: SfeTipQaUiElement[] | string;
    @Input() screenName: string;
    @Input() parentScope: any;
    @Input() lang: any;

    @Output() deleteSegmentClicked = new EventEmitter<any>();

    angularDataService: AngularDataService;

    customDataCalcGridContainer: string;
    timeLapseEventListGridConainer: string;
    
    @ViewChildren("customDataCalcInstGrid") customDataCalInstDataGrids: QueryList<GridComponent>;
    @ViewChildren("sfeTimeLapseInstGrid") sfeTimeLapseInstDataGrids: QueryList<GridComponent>;
    @ViewChild('customDataCalcGridComponent') customDataCalcGridComponent: GridComponent;
    @ViewChild('timeLapseEventListGridComponent') timeLapseEventListGridComponent: GridComponent;

    constructor(public tipSharedService: TipSharedService, private changeDetectorRef: ChangeDetectorRef, router: Router) {
        super("specInstWithDataSegments", tipSharedService.angularDataService, tipSharedService.navigationService, null, tipSharedService, router);
        this.angularDataService = this.tipSharedService.angularDataService;
        this.customDataCalcGridContainer = GRID_CONTAINERS_GENERIC_NAMES.FACTORY_CODE_GRID_CONTAINER;
        this.timeLapseEventListGridConainer = GRID_CONTAINERS_GENERIC_NAMES.TIME_LAPSE_EVENT_LIST_GRID_CONTAINER;
    }

    ngOnInit() {
        this.changeDetectorRef.detectChanges();
    }

    ngAfterViewInit(): void {
        // this.prepareInputsForSpecInst();
        // this.changeDetectorRef.detectChanges();
    }

    // ngAfterViewChecked(): void {
    //     this.prepareInputsForSpecInst();
    //     this.changeDetectorRef.detectChanges();
    // }

    ngOnChanges() {
        this.prepareInputsForSpecInst();
    }

    prepareInputsForSpecInst() {
        if(!lodash.isEmpty(this.customElementList) && (typeof this.customElementList) == "string") {
            this.customElementList = JSON.parse(this.customElementList as string);
        }
        if(this.screenName == "specificInstructions" || this.screenName == "workInstructions") {
            this.parentScope = !lodash.isEmpty(this.angularDataService.getSpecificInstructionScopeForRenderingDs()) 
                ? this.angularDataService.getSpecificInstructionScopeForRenderingDs() : {};
            const notViewOnly = !this.isViewOnlyForSpecInstructions();
            if (Array.isArray(this.customElementList)) {
                (this.customElementList as any[]).forEach(element => {
                    element.segmentLabelEditEnabled = notViewOnly;
                    if (notViewOnly) {
                        element.onSegmentLabelStartEdit = (currentLabel: string) => {
                            if (this.parentScope && this.parentScope.showSegmentLabelEditModal) {
                                this.parentScope.showSegmentLabelEditModal(element.elementId, currentLabel);
                            }
                        };
                        element.onSegmentLabelEdit = (newLabel: string) => {
                            element.segmentLabel = newLabel;
                            if (this.parentScope && this.parentScope.updateSegmentLabel) {
                                this.parentScope.updateSegmentLabel(element.elementId, newLabel);
                            }
                        };
                    }
                });
            }
        }
        if(!lodash.isEmpty(this.lang) && (typeof this.lang) == "string") {
            this.lang = JSON.parse(this.lang);
        }
    }

    deleteElement(element) {
        if(this.deleteSegmentClicked) {
            this.deleteSegmentClicked.emit(element);
        }
    }

    isViewOnlyForSpecInstructions() {
        if(this.screenName) {
            if(this.screenName == "specificInstructions" || this.screenName == "workInstructions") {
                return !(this.parentScope?.canEditOrDeleteSpecificInstruction?.() ?? true);
            }
        }
        return true;
    }

}// Missing CommonModule export
