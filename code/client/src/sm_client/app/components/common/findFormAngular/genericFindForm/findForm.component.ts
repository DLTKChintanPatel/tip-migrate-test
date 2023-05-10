import $log from 'hlog';
import { AfterViewInit, Component, ElementRef, Input, ViewChild } from '@angular/core';
import { showTabContent, hideTabContent, addClassToElement, removeClassFromElement } from '../../../../utils/htmlComponentUtils';

@Component({
  selector: 'find-form',
  templateUrl: './findForm.html'
})
export class FindFormComponent implements AfterViewInit {
	
	@Input() modalTitle: string;
	@Input() lang: Map<string, string>;
	@Input() ignoreDrag: boolean = false;
	@Input() ignoreResize: boolean = false;
	@Input() additionalTab: boolean = false;
	@Input() additionalTabTitle: string;
	@Input() gridOnlyFindForm: boolean = false;
	@Input() modalClass: string = "modal";
	@Input() width: number = 400;
	@ViewChild('findFormElement', { static: false }) findFormElement: ElementRef;
	@ViewChild('queryTab', { static: false }) queryTabElement: ElementRef;
	@ViewChild('listTab', { static: false }) listTabElement: ElementRef;
	@ViewChild('queryTabMenuItem', { static: false }) queryTabMenuElement: ElementRef;
	@ViewChild('listTabMenuItem', { static: false }) listTabMenuElement: ElementRef;
	@ViewChild('additionalTab', { static: false }) additionalTabElement: ElementRef;
	@ViewChild('additionalTabMenuItem', { static: false }) additionalTabMenuElement: ElementRef;
	@ViewChild('gridOnly', { static: false }) gridOnlyElement: ElementRef;
	@ViewChild('gridOnlyMenuItem', { static: false }) gridOnlyMenuElement: ElementRef;

	constructor() {
		
	}

	ngAfterViewInit(): void {
		if (!this.ignoreResize) {
			($(this.findFormElement.nativeElement).find('.modal-content') as any).resizable({ "minWidth": this.width, "handles": 'e' });
		}
		if (this.width > 400) {
			($(this.findFormElement.nativeElement).find('.modal-content') as any).width(this.width);
		}
		if (!this.ignoreDrag) {
			($(this.findFormElement.nativeElement).find('.modal-content') as any).draggable({ "handle": '.modal-header' });
		}
        $(this.findFormElement.nativeElement).on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
	}

	showFindForm() {
		if(this.gridOnlyFindForm) this.populateGridOnlyFindForm();
		else this.navigateToQueryTab();
		($(this.findFormElement.nativeElement) as any).modal('show');
	}

	hideFindForm() {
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

	navigateToQueryTab() {
		if(!this.gridOnlyFindForm) {
			if (this.additionalTab) {
				this.hideAdditionalTab();
			}
			this.hideListTab();
			this.showQueryTab();
		} else {
			$log.info('Find form is in Grid Only mode, cannot navigate to query tab.');
		}
	}

	navigateToListTab() {
		if(!this.gridOnlyFindForm) {
			if (this.additionalTab) {
				this.hideAdditionalTab();
			}
			this.hideQueryTab();
			this.showListTab();
		} else {
			$log.info('Find form is in Grid Only mode, cannot navigate to list tab.');
		}
	}

	navigateToAdditionalTab() {
		if(!this.gridOnlyFindForm && this.additionalTab) {
			this.hideQueryTab();
			this.hideListTab();
			this.showAdditionalTab();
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

}