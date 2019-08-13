// LINT_TAG 6E508DCA4B7497E625AE66482A311DA635C97FAFE164553C584B1DAAAA62E44E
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
