// LINT_TAG D1D1C24AB803097DFFDA7BB12462037296A3209F1D73D7CE9D5D05C34B4AB389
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
