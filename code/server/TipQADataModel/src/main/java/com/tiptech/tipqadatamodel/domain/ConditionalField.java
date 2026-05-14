// LINT_TAG A911E494A6446B5DE945FBC49525D328B0E191D6A2BD3F328F70AA268DD1B1AC
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author Paul
 */
@Entity
@Table(name = "CONDITIONAL_FIELD")
public class ConditionalField extends DomainBase {
    @EmbeddedId
    private ConditionalFieldId conditionalFieldId;
    @Transient
    private String id;
    @Transient
    private String moduleType;
    @Column(name = "DISPLAY_KEY", nullable = false, length = 50)
    private String displayKey;
    @Column(name = "DISPLAY_ORDER", nullable = false)
    private int displayOrder;
    @Column(name = "OP_GROUP_NAME", nullable = false, length = 20)
    private String opGroupName;
    
    public ConditionalField() {
        this.conditionalFieldId = new ConditionalFieldId();
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
        this.conditionalFieldId.setId(id);
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
        this.conditionalFieldId.setModuleType(moduleType);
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

    public ConditionalFieldId getConditionalFieldId() {
        return conditionalFieldId;
    }

    public void setConditionalFieldId(ConditionalFieldId conditionalFieldId) {
        this.conditionalFieldId = conditionalFieldId;
        this.id = this.conditionalFieldId.getId();
        this.moduleType = this.conditionalFieldId.getModuleType();
    }
}