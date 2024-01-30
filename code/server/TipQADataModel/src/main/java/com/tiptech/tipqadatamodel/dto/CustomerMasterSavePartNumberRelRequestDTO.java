// LINT_TAG F70E6ED5D380552712A750D3E9A19BBC7DCBA30E3C902A6E6CD1DEB6AFCA4A3F

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class CustomerMasterSavePartNumberRelRequestDTO extends RequestDTO {
    private CustomerPartNumberRelDTO partNumberRel;
    
    public CustomerMasterSavePartNumberRelRequestDTO() {}

    public CustomerPartNumberRelDTO getPartNumberRel() {
        return partNumberRel;
    }

    public void setPartNumberRel(CustomerPartNumberRelDTO partNumberRel) {
        this.partNumberRel = partNumberRel;
    }
    
    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(getPartNumberRel() == null) {
            message = addMessage(message, "\nPart Number Relation : ");
            message.append(getPartNumberRel());
        }
        return message;
    }
}
