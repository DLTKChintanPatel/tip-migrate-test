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
	@ViewChild('findFormElement', { static: false }) findFormElement: ElementRef;
	@ViewChild('queryTab', { static: false }) queryTabElement: ElementRef;
	@ViewChild('listTab', { static: false }) listTabElement: ElementRef;
	@ViewChild('queryTabMenuItem', { static: false }) queryTabMenuElement: ElementRef;
	@ViewChild('listTabMenuItem', { static: false }) listTabMenuElement: ElementRef;
	@ViewChild('additionalTab', { static: false }) additionalTabElement: ElementRef;
	@ViewChild('additionalTabMenuItem', { static: false }) additionalTabMenuElement: ElementRef;

	constructor() {
		
	}

	ngAfterViewInit(): void {
		if (!this.ignoreResize) {
			($(this.findFormElement.nativeElement).find('.modal-content') as any).resizable({ "minWidth": 400, "handles": 'e' });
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
		this.navigateToQueryTab();
		($(this.findFormElement.nativeElement) as any).modal('show');
	}

	hideFindForm() {
		($(this.findFormElement.nativeElement) as any).modal('hide');
	}

	hideListTab() {
		hideTabContent(this.listTabElement.nativeElement);
		removeClassFromElement(this.listTabMenuElement.nativeElement, 'active');
	}

	hideQueryTab() {
		hideTabContent(this.queryTabElement.nativeElement);
		removeClassFromElement(this.queryTabMenuElement.nativeElement, 'active');
	}

	hideAdditionalTab() {
		hideTabContent(this.additionalTabElement.nativeElement);
		removeClassFromElement(this.additionalTabMenuElement.nativeElement, 'active');
	}

	showListTab() {
		showTabContent(this.listTabElement.nativeElement);
		addClassToElement(this.listTabMenuElement.nativeElement, 'active');
	}

	showQueryTab() {
		showTabContent(this.queryTabElement.nativeElement);
		addClassToElement(this.queryTabMenuElement.nativeElement, 'active');
	}

	showAdditionalTab() {
		showTabContent(this.additionalTabElement.nativeElement);
		addClassToElement(this.additionalTabMenuElement.nativeElement, 'active');
	}

	navigateToQueryTab() {
		if (this.additionalTab) {
			this.hideAdditionalTab();
		}
		this.hideListTab();
		this.showQueryTab();
	}

	navigateToListTab() {
		if (this.additionalTab) {
			this.hideAdditionalTab();
		}
		this.hideQueryTab();
		this.showListTab();
	}

	navigateToAdditionalTab() {
		this.hideQueryTab();
		this.hideListTab();
		this.showAdditionalTab();
	}

}