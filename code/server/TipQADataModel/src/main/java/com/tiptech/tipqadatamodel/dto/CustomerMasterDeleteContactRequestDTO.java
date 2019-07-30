// LINT_TAG 79EB5BC2811BC84783A6B534FEC043A15C8A022493AAB2634F2EA4BFB2866470
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class CustomerMasterDeleteContactRequestDTO extends RequestDTO {

    private long GCustomerSiteContactsPk;

    public CustomerMasterDeleteContactRequestDTO() {
    }

    public long getGCustomerSiteContactsPk() {
        return GCustomerSiteContactsPk;
    }

    public void setGCustomerSiteContactsPk(long GCustomerSiteContactsPk) {
        this.GCustomerSiteContactsPk = GCustomerSiteContactsPk;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(getGCustomerSiteContactsPk() == 0) {
            message = addMessage(message, "\nCustomer Site Contacts Pk : ");
            message.append(getGCustomerSiteContactsPk());
        }
        return message;
    }
}
