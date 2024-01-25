// LINT_TAG E792160016301191FEA65D1DB699D9F64F0D50C3646EB630CAEB057CFA653FD4
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CaAssociatedParts;

public class CaAssociatedPartsDTO {
    private String partRevision;
    private String partDescription;
    private CaAssociatedParts caAssociatedParts;

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getPartDescription() {
        return partDescription;
    }

    public void setPartDescription(String partDescription) {
        this.partDescription = partDescription;
    }

    public CaAssociatedParts getCaAssociatedParts() {
        return caAssociatedParts;
    }

    public void setCaAssociatedParts(CaAssociatedParts caAssociatedParts) {
        this.caAssociatedParts = caAssociatedParts;
    }
}
