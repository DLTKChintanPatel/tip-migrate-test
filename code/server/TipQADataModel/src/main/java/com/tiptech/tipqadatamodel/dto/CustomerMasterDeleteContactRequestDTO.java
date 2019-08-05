// LINT_TAG 5FAC0BBF0BEBA0B3A66AD619F4F0C6019B2D8570A580BC8D86054F0134DC57BB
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
