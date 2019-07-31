// LINT_TAG 260BD1D68210821E148F005BE7A1FFB859E023F91E48ACCE39E6330258E91B9B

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
