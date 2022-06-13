import { AfterViewInit, Component, ElementRef, Input, ViewChild } from '@angular/core';
import { showTabContent, hideTabContent, addClassToElement, removeClassFromElement } from '../../../../utils/htmlComponentUtils';

@Component({
  selector: 'find-form',
  templateUrl: './findForm.html'
})
export class FindFormComponent implements AfterViewInit {
	// @Input() name: string;
	@Input() modalTitle: string;
	@Input() lang: any;
	@Input() ignoreDrag: boolean = false;
	@Input() ignoreResize: boolean = false;
	@ViewChild('findFormElement', { static: false }) findFormElement: ElementRef;
	@ViewChild('queryTab', { static: false }) queryTabElement: ElementRef;
	@ViewChild('listTab', { static: false }) listTabElement: ElementRef;
	@ViewChild('queryTabMenuItem', { static: false }) queryTabMenuElement: ElementRef;
	@ViewChild('listTabMenuItem', { static: false }) listTabMenuElement: ElementRef;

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

	navigateToQueryTab() {
		hideTabContent(this.listTabElement.nativeElement);
		showTabContent(this.queryTabElement.nativeElement);
		removeClassFromElement(this.listTabMenuElement.nativeElement, 'active');
		addClassToElement(this.queryTabMenuElement.nativeElement, 'active');
	}

	navigateToListTab() {
		hideTabContent(this.queryTabElement.nativeElement);
		showTabContent(this.listTabElement.nativeElement);
		removeClassFromElement(this.queryTabMenuElement.nativeElement, 'active');
		addClassToElement(this.listTabMenuElement.nativeElement, 'active');
	}
}