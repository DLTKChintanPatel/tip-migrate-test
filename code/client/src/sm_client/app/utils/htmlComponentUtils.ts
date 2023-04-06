export function makeModalResizableAndDraggable(selector: string | HTMLElement) {
    ($(selector as any).find('.modal-content') as any).resizable({ "minWidth": 400, "handles": 'e' });
    ($(selector as any).find('.modal-dialog') as any).draggable({ "handle": '.modal-header' });
    $(selector as any).on('show.bs.modal', function () {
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
    ($(selector as any) as any).modal('show')
}

export function hideModal(selector: string | HTMLElement) {
    ($(selector as any) as any).modal('hide')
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

export function openTabFunction(evt, idName, specificTab?, specificTabLinks?) {
    console.log(evt, idName);
    if (!document.getElementById(idName + "Tab") || !document.getElementById(idName + "Tab").className.includes("disabled")) {
        var i, tabcontent, tablinks;
        if(specificTab) {
            tabcontent = document.getElementsByClassName(specificTab);
        } else {
            tabcontent = document.getElementsByClassName("tabcontent");
        }
        for (i = 0; i < tabcontent.length; i++) {
            tabcontent[i].style.display = "none";
        }
        if (specificTabLinks) {
            tablinks = document.getElementsByClassName(specificTabLinks);
        }
        if (!specificTabLinks || tablinks == null || tablinks.length == 0) {
            tablinks = document.getElementsByClassName("tablinks");
        }
        for (i = 0; i < tablinks.length; i++) {
            tablinks[i].className = tablinks[i].className.replace(" active", "");
            tablinks[i].className = tablinks[i].className.replace("active", "");
            tablinks[i].style.height = "";
        }
        document.getElementById(idName).style.display = "block";

        $("#" + idName + "Tab").css("height", "40px");
        $("#" + idName + "Tab").addClass("active");

        evt.target.style.height = "40px";
        if (evt.currentTarget) {
            evt.currentTarget.className += " active";
        }
    }
}
