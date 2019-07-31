// LINT_TAG 1FD6D5DB10BBBFC67328B6C87D5728FFBFE8B5A458F79BD5BCAF0736BE8943E8

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GCustomerSiteContacts;

/**
 *
 * @author Anand
 */
public class CustomerMasterSaveContactRequestDTO extends RequestDTO {
    private GCustomerSiteContacts gCustomerSiteContacts;

    public GCustomerSiteContacts getgCustomerSiteContacts() {
        return gCustomerSiteContacts;
    }

    public void setgCustomerSiteContacts(GCustomerSiteContacts gCustomerSiteContacts) {
        this.gCustomerSiteContacts = gCustomerSiteContacts;
    }
    
    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(getgCustomerSiteContacts() == null) {
            message = addMessage(message, "\nCustomer Site Contact: ");
            message.append(getgCustomerSiteContacts());
        }
        return message;
    }
}
