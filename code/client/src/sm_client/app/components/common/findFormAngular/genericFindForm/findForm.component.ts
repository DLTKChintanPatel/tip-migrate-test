import $log from 'hlog';
import { AfterViewInit, Component, ElementRef, EventEmitter, Input, Output, ViewChild, OnDestroy, input, signal } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { showTabContent, hideTabContent, addClassToElement, removeClassFromElement } from '../../../../utils/htmlComponentUtils';
import { FindFormService } from './findForm.service';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { isNullOrEmpty, isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';

@Component({
  selector: 'find-form',
  templateUrl: './findForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ]
})
export class FindFormComponent implements AfterViewInit, OnDestroy {

	@Input() modalTitle: string;
	lang = input<Map<string, string>>();
	@Input() ignoreDrag: boolean = false;
	@Input() ignoreResize: boolean = false;
	@Input() additionalTab: boolean = false;
	@Input() additionalTabTitle: string;
	@Input() gridOnlyFindForm: boolean = false;
	@Input() modalClass: string = "modal";
	@Input() width: number = 400;
	@Input() isTipTreeList: boolean = false;

	@Output() onListTabClicked = new EventEmitter();

	@ViewChild('findFormElement', { static: false }) findFormElement: ElementRef;
	@ViewChild('queryTab', { static: false }) queryTabElement: ElementRef;
	@ViewChild('listTab', { static: false }) listTabElement: ElementRef;
	@ViewChild('queryTabMenuItem', { static: false }) queryTabMenuElement: ElementRef;
	@ViewChild('listTabMenuItem', { static: false }) listTabMenuElement: ElementRef;
	@ViewChild('additionalTab', { static: false }) additionalTabElement: ElementRef;
	@ViewChild('additionalTabMenuItem', { static: false }) additionalTabMenuElement: ElementRef;
	@ViewChild('gridOnly', { static: false }) gridOnlyElement: ElementRef;
	@ViewChild('gridOnlyMenuItem', { static: false }) gridOnlyMenuElement: ElementRef;

	findFormService: FindFormService;
	// Signal to trigger UI refresh for OnPush components
	private refreshTrigger = signal<number>(0);
	selectFirstRow: boolean = true;
	preserveSelection: boolean = false;
	needCleanUp: boolean = false;
	listTabGridHeightDifference: number = 0;
	additionalTabGridHeightDifference: number = 0;
	additionalTabGridInstance: GridComponent = null;

	private readonly LIST_GRID_HEIGHT_OFFSET = 100;
	private readonly ADDITIONAL_GRID_HEIGHT_OFFSET = 100;
	private readonly SCREEN_BOTTOM_OFFSET = 90;
	private readonly GRID_TOP_POSITION_OFFSET = 160;

	private get modalContent() {
		return $(this.findFormElement.nativeElement).find('.modal-content');
	}

	constructor(findFormService: FindFormService) {
		this.findFormService = findFormService;
	}

	ngAfterViewInit(): void {
		if (!this.ignoreResize) {
			(this.modalContent as any).resizable({
				"minWidth": this.width,
				"minHeight": 450,
				"maxHeight": this.calculateMaxResizableHeight(),
				"handles": 'e,s,se',
				"resize": () => {
					this.updateGridHeightOnResize();
				}
			});
		}

		if (this.width > 400) {
			(this.modalContent as any).width(this.width);
		}
		if (!this.ignoreDrag) {
			(this.modalContent as any).draggable({
				handle: '.modal-header',
				"stop": () => {
					const newMaxHeight = this.calculateMaxResizableHeight();
					(this.modalContent as any)
						.resizable('option', 'maxHeight', newMaxHeight);
				}
			});
		}
        $(this.findFormElement.nativeElement).on('show.bs.modal', function () {
            console.log('🔧 FindFormComponent: ngAfterViewInit show.bs.modal handler - setting max-height');
            const modalBody = $(this).find('.modal-body');
            modalBody.css({
                'max-height': '100%'
            });
            console.log('🔧 FindFormComponent: Modal-body max-height set to:', modalBody.css('max-height'));
        });
	}

	ngOnDestroy(): void {
		const host = this.findFormElement?.nativeElement;
		if (!host) return;
		const $findForm: any = $(host);
		// Remove the specific Bootstrap event
		$findForm.off('show.bs.modal');

		// Ensure modal is fully torn down (prevents stuck backdrop/body class)
		try { $findForm.modal('hide'); } catch {}
		try { $findForm.modal('dispose'); } catch {}

		// Destroy jQuery UI behaviors
		try {
			if (this.modalContent.length) {
				(this.modalContent as any).draggable('destroy');
				(this.modalContent as any).resizable('destroy');
			}
		} catch {}
	}

	renderFindForm(needCleanUp: boolean = false) {
		console.log('🟢 FindFormComponent: renderFindForm START', { needCleanUp, gridOnlyFindForm: this.gridOnlyFindForm });
		this.needCleanUp = needCleanUp;
		if(this.gridOnlyFindForm) this.populateGridOnlyFindForm();
		else this.navigateToQueryTab();

		const modalElement = $(this.findFormElement.nativeElement);

		// Trigger refresh signal for OnPush components
		this.refreshTrigger.update(v => v + 1);

		// Apply SFE-specific fixes for modal freeze and visibility issues
		if (this.isInSfeContext()) {
			this.applySfeModalFixes(modalElement);
		} else {
			// Not in SFE, show normally
			(modalElement as any).modal('show');
		}
	}

	/**
	 * Apply SFE-specific modal fixes to prevent freeze and visibility issues
	 * This fixes the issue where modals inside shopDataModal don't display correctly
	 */
	private applySfeModalFixes(modalElement: JQuery): void {
		console.log('🔧 FindFormComponent: SFE context detected - applying fixes');

		// Step 1: Move modal outside parent if needed
		this.moveModalOutsideParent(modalElement);

		// Step 2: Apply styling after DOM settles
		setTimeout(() => {
			this.applySfeModalStyles(modalElement);

			// Show modal after styling is applied
			(modalElement as any).modal('show');

			// Step 3: Fix backdrop z-index after modal shows
			this.fixBackdropZIndex();
		}, 10); // Small delay to allow DOM to settle after move
	}

	/**
	 * Move modal outside of shopDataModal to body if it's nested inside
	 * This prevents z-index and visibility issues
	 */
	private moveModalOutsideParent(modalElement: JQuery): void {
		const shopDataModal = $('#shopDataModal');
		if (shopDataModal.length > 0 && $.contains(shopDataModal[0], modalElement[0])) {
			console.log('🔧 FindFormComponent: Found inside shopDataModal - moving outside');
			const detachedModal = modalElement.detach();
			$('body').append(detachedModal);
			console.log('✅ FindFormComponent: Moved to body');
		}
	}

	/**
	 * Apply SFE-specific modal styles for proper display and sizing
	 * Sets high z-index, positioning, and fixes modal dialog/content/body sizing
	 */
	private applySfeModalStyles(modalElement: JQuery): void {
		// High z-index and full-screen positioning for SFE
		modalElement.css({
			'z-index': '2100',
			'display': 'block',
			'overflow': 'auto',
			'width': '100%',
			'height': '100%',
			'position': 'fixed',
			'top': '0',
			'left': '0'
		});

		// Fix modal-dialog sizing
		const modalDialog = modalElement.find('.modal-dialog');
		modalDialog.css({
			'display': 'block',
			'width': '660px',
			'margin': '90px auto'
		});

		// Fix modal-content sizing
		const modalContent = modalElement.find('.modal-content');
		modalContent.css({
			'display': 'block',
			'min-height': '200px'
		});

		// Fix modal-body with scrolling
		const modalBody = modalElement.find('.modal-body');
		modalBody.css({
			'display': 'block',
			'max-height': 'calc(100vh - 210px)',
			'overflow-y': 'auto'
		});

		console.log('🔧 FindFormComponent: Applied SFE modal styles');
	}

	/**
	 * Fix backdrop z-index to be just below the modal
	 * Ensures backdrop doesn't cover the modal
	 */
	private fixBackdropZIndex(): void {
		setTimeout(() => {
			const backdrop = $('.modal-backdrop');
			if (backdrop.length > 0) {
				backdrop.css('z-index', '2099');
				console.log('🔧 FindFormComponent: Backdrop z-index set to 2099');
			}
		}, 100); // Wait for backdrop to be created
	}

	private isInSfeContext(): boolean {
		return document.getElementById('shopFloorUi') !== null;
	}

	showFindForm(gridInstance: GridComponent, rowSelectionKey: string, additionalGridInstance?: GridComponent) {
		console.log('🟢 FindFormComponent: showFindForm called', { gridInstance, rowSelectionKey, additionalGridInstance });
		this.findFormService.setGridInstance(gridInstance);
		this.findFormService.setSelectionKey(rowSelectionKey ?? "");
		this.additionalTabGridInstance = additionalGridInstance;
		console.log('🟢 FindFormComponent: Calling renderFindForm(true)...');
		this.renderFindForm(true);
		console.log('✅ FindFormComponent: showFindForm completed');
	}

	hideFindForm() {
		if (this.needCleanUp) {
			this.findFormService.removeSelectionKey();
			this.findFormService.removeGridInstance();
		}
		($(this.findFormElement.nativeElement) as any).modal('hide');
	}

	private hideListTab() {
		hideTabContent(this.listTabElement.nativeElement);
		removeClassFromElement(this.listTabMenuElement.nativeElement, 'active');
	}

	private hideQueryTab() {
		hideTabContent(this.queryTabElement.nativeElement);
		removeClassFromElement(this.queryTabMenuElement.nativeElement, 'active');
	}

	private hideAdditionalTab() {
		hideTabContent(this.additionalTabElement.nativeElement);
		removeClassFromElement(this.additionalTabMenuElement.nativeElement, 'active');
	}

	private showListTab() {
		showTabContent(this.listTabElement.nativeElement);
		addClassToElement(this.listTabMenuElement.nativeElement, 'active');
	}

	private showQueryTab() {
		showTabContent(this.queryTabElement.nativeElement);
		addClassToElement(this.queryTabMenuElement.nativeElement, 'active');
	}

	private showAdditionalTab() {
		showTabContent(this.additionalTabElement.nativeElement);
		addClassToElement(this.additionalTabMenuElement.nativeElement, 'active');
	}

	private showGridOnly() : void {
		showTabContent(this.gridOnlyElement.nativeElement);
		addClassToElement(this.gridOnlyMenuElement.nativeElement, 'active');
	}

	navigateToQueryTab(preserveSelection?: boolean) {
		if(!this.gridOnlyFindForm) {
			if (this.additionalTab) {
				this.hideAdditionalTab();
			}
			this.hideListTab();
			this.showQueryTab();
			this.preserveSelection = preserveSelection;
		} else {
			$log.info('Find form is in Grid Only mode, cannot navigate to query tab.');
		}
	}

	navigateToListTab(ignoreSelection?: boolean) {
		if(!this.gridOnlyFindForm) {
			if (this.additionalTab) {
				this.hideAdditionalTab();
			}
			this.hideQueryTab();
			this.showListTab();

			const dataGrid = this.findFormService.getGridInstance();

			// Calculate list tab height difference for resizing
			const listTabHeight = $(this.listTabElement.nativeElement).height() || 0;
			const gridHeight = dataGrid?.getGridInstance()?.option('height') as number || 0;
			this.listTabGridHeightDifference = listTabHeight - gridHeight;
			this.updateGridHeightOnResize();

			if(this.needCleanUp && dataGrid) {
				//select first row if user queries and navigates to list tab and no row is selected
				this.selectFirstRow = !ignoreSelection;
				const isSingleSelectionMode = !this.isTipTreeList ? dataGrid.getGridInstance().option('selection.mode') !== 'multiple' : true;
				const rowSelectionKey = this.findFormService.getSelectionKey();
				dataGrid.getGridInstance().option("onContentReady", (e) => {
					let keys = e.component.getSelectedRowKeys();
					let gridData = e.component.getVisibleRows();
					const hasGridSingleResult = !isNullOrUndefined(gridData) && gridData.length === 1;
					if (keys.length == 0 && this.selectFirstRow && (isSingleSelectionMode || hasGridSingleResult) && !this.isTipTreeList) {
						GridHelper.scrollToTopAndSelectFirstRecord(dataGrid);
						this.selectFirstRow = false;
					}
				});

				dataGrid.getGridInstance().option("onRowClick", (e) => {
					let grid = dataGrid.getGridInstance();
					if (grid && !e.event.ctrlKey && !isSingleSelectionMode) {
						if (!isNullOrEmpty(rowSelectionKey)) {
							grid.selectRows([ e.data[rowSelectionKey] ], false);
						} else {
							grid.selectRows([ e.data ], false);
						}
					} else if(this.isTipTreeList) {
					        e.component.selectRows([e.data], false);
                                        }
				});

				if(!this.preserveSelection && !ignoreSelection) {
					// 2025-06-05: Delay clearing to allow DevExtreme state restoration to complete first
					// This fixes timing issue where synchronous clearing interferes with asynchronous grid state restoration
					setTimeout(() => {

					if(!this.isTipTreeList) {
						// Clear selection for new queries
						dataGrid.getGridInstance().clearSelection();

						// 2025-06-05: Clear page state for new queries - reset to page 1
						// This ensures new queries always start on page 1 instead of preserving previous page
						dataGrid.getGridInstance().option('paging.pageIndex', 0);

						if (isSingleSelectionMode) {
							GridHelper.scrollToTopAndSelectFirstRecord(dataGrid);
						}
                                          } else {
						this.onListTabClicked.emit();
					}
				}, 0); // Allow DevExtreme's async state restoration to run first
				this.preserveSelection = true;
				}
			} else {
				$log.info('Find form is in Grid Only mode, cannot navigate to list tab.');
			}
		}
	}

	navigateToAdditionalTab() {
		if(!this.gridOnlyFindForm && this.additionalTab) {
			this.hideQueryTab();
			this.hideListTab();
			this.showAdditionalTab();

			// Calculate additional tab height difference for resizing
			if (this.additionalTabGridInstance) {
				const additionalTabHeight = $(this.additionalTabElement.nativeElement).height() || 0;
				const gridHeight = this.additionalTabGridInstance.getGridInstance() ? (this.additionalTabGridInstance.getGridInstance().option('height') as number) : 0;
				this.additionalTabGridHeightDifference = additionalTabHeight - gridHeight;
			}
		} else {
			$log.info('Find form is in Grid Only mode, cannot navigate to additional tab.');
		}
	}

	private populateGridOnlyFindForm() : void {
		this.hideQueryTab();
		this.hideListTab();
		if (this.additionalTab) {
			this.hideAdditionalTab();
		}
		this.showGridOnly();
	}

	private updateGridHeightOnResize(): void {
		const modalContentHeight = this.modalContent.height();
		const modalHeaderHeight = this.modalContent.find('.modal-header').outerHeight() || 0;

		// Update list tab grid with its specific height difference
		const listGridHeight = modalContentHeight - this.LIST_GRID_HEIGHT_OFFSET - modalHeaderHeight - this.listTabGridHeightDifference;
		const gridInstance = this.findFormService.getGridInstance();
		if (gridInstance && gridInstance.getGridInstance()) {
			gridInstance.getGridInstance().option('height', listGridHeight);
		}

		// Update additional tab grid with its specific height difference
		if (this.additionalTabGridInstance && this.additionalTabGridInstance.getGridInstance()) {
			const additionalGridHeight = modalContentHeight - this.ADDITIONAL_GRID_HEIGHT_OFFSET - modalHeaderHeight - this.additionalTabGridHeightDifference;
			this.additionalTabGridInstance.getGridInstance().option('height', additionalGridHeight);
		}

		this.updateTabHeightOnResize(this.queryTabElement, modalContentHeight, modalHeaderHeight);
	}

	private updateTabHeightOnResize(tabElement: ElementRef, modalContentHeight: number, modalHeaderHeight: number): void {
		if (tabElement && tabElement.nativeElement) {
			const availableHeight = modalContentHeight - modalHeaderHeight - this.SCREEN_BOTTOM_OFFSET;
			$(tabElement.nativeElement).css({
				'max-height': availableHeight + 'px',
				'overflow-y': 'auto',
				'padding-left': 20,
				'padding-right': 20
			});
		}
	}

	private calculateMaxResizableHeight(): number {
		const modalTop = this.modalContent.offset()?.top || this.GRID_TOP_POSITION_OFFSET;
		return window.innerHeight - modalTop;
	}
}
