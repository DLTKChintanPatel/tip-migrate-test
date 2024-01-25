// LINT_TAG 3242494392AD3676773AC1BBA65042FDF08298D26782787F2B89A0AEA4E14FAA
package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.domain.AmType;
import com.tiptech.tipqadatamodel.domain.AmTypeCaTypeRel;

import java.util.List;

public class AmTypeMigrationDTO extends BaseUiLayoutMigrationDTO {
    private AmType amType;
    private List<AmTypeCaTypeRel> amTypeCaTypeRelList;
    private String commentsMtsnText;

    public AmType getAmType() {
        return amType;
    }

    public void setAmType(AmType amType) {
        this.amType = amType;
    }

    public List<AmTypeCaTypeRel> getAmTypeCaTypeRelList() {
        return amTypeCaTypeRelList;
    }

    public void setAmTypeCaTypeRelList(List<AmTypeCaTypeRel> amTypeCaTypeRelList) {
        this.amTypeCaTypeRelList = amTypeCaTypeRelList;
    }

    public String getCommentsMtsnText() {
        return commentsMtsnText;
    }

    public void setCommentsMtsnText(String commentsMtsnText) {
        this.commentsMtsnText = commentsMtsnText;
    }
}
