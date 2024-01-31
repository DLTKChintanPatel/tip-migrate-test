// LINT_TAG A911E494A6446B5DE945FBC49525D328B0E191D6A2BD3F328F70AA268DD1B1AC
package com.tiptech.tipqadatamodel.domain;

/**
 *
 * @author Paul
 */
public class ConditionalField extends DomainBase {
    private String id;
    private String moduleType;
    private String displayKey;
    private int displayOrder;
    private String opGroupName;
    
    public ConditionalField() {}

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public String getDisplayKey() {
        return displayKey;
    }

    public void setDisplayKey(String displayKey) {
        this.displayKey = displayKey;
    }

    public int getDisplayOrder() {
        return displayOrder;
    }

    public void setDisplayOrder(int displayOrder) {
        this.displayOrder = displayOrder;
    }

    public String getOpGroupName() {
        return opGroupName;
    }

    public void setOpGroupName(String opGroupName) {
        this.opGroupName = opGroupName;
    }
    
    
}
