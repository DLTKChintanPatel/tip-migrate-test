// LINT_TAG B1E130335630C402BEDB49C4378770D4C6D122EB8399E6EE4C12270CABE6EF3D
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
