// LINT_TAG C75506E7AA8C44ADB553C026DC0E117F2B7386BAD4ADDB220FD84EFBA61A4E6E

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
