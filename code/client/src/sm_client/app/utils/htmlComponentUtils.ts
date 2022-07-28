export function makeModalResizableAndDraggable(selector: string | HTMLElement) {
    ($(selector).find('.modal-content') as any).resizable({ "minWidth": 400, "handles": 'e' });
    ($(selector).find('.modal-dialog') as any).draggable({ "handle": '.modal-header' });
    $(selector).on('show.bs.modal', function () {
        $(this).find('.modal-body').css({
            'max-height': '100%'
        });
    });
}

export function makeAllTipUsedModalResizableAndDraggable() {
    const tipUsedModalSelected = ["div.modal","div.modal2","div.modal3"];
    tipUsedModalSelected.forEach(makeModalResizableAndDraggable)
}

export function showModal(selector: string | HTMLElement) {
    ($(selector) as any).modal('show')
}

export function hideModal(selector: string | HTMLElement) {
    ($(selector) as any).modal('hide')
}

//When findform is open form such a screen where background tab is not implemented as Component.
//Then tab of opened findform closes the tab of the background. So, to keep background tab opened we are displaying that particular element by using this method.
export function unhideBackgroundTab(tabElementId) {
    let tabElement = $('#' + tabElementId);
    setTimeout(() => {
        tabElement.css({
            'display': 'block'
        });
    }, 0);
}

export function showTabContent(element: any) {
    addClassToElement(element, "active");
    ($(element) as any).css("display", "block");
}

export function hideTab(tabElement: any, menuItemElement: any) {
    hideTabContent(tabElement);
    removeClassFromElement(menuItemElement, 'active');
}

export function showTab(tabElement: any, menuItemElement: any) {
    showTabContent(tabElement);
    addClassToElement(menuItemElement, 'active');
}


export function hideTabContent(element: any) {
    removeClassFromElement(element, "active");
    ($(element) as any).css("display", "none");
}

export function addClassToElement(element: any, className: string) {
    ($(element) as any).addClass(className);
}

export function removeClassFromElement(element: any, className: string) {
    ($(element) as any).removeClass(className);
}

/**
 * Remove tabIndex property from all the modal that has negative tabIndex. One must call the returned function when the effect is no longer needed.
 * 
 * @returns function to restore all the modals negative tabIndex from which tabIndex was removed
 */
export function removeNegativeTabIndexFromExistingModals() {
    // the default tab index for uibModal is -1.
    // If there is some opened modal with tab index
    // then no input element in uibModal can be focused
    // To resolve this, we are removing the tabIndex attributes from them
    // and will restore them later when the modal get closed
    const tabIndexedElements = $('.modal:visible[tabIndex=-1]');
    tabIndexedElements.removeAttr('tabindex');
    return () => {
        tabIndexedElements.attr('tabindex', -1);
    }
}