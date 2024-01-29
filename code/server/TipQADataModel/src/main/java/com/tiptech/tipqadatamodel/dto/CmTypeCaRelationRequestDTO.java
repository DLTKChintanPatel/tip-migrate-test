// LINT_TAG 5AC29B7AFF46C3CCBCAFEB3E1AA3D56FEF5B876BD91CB480E745C8D397711083
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author enosis
 */
public class CmTypeCaRelationRequestDTO extends BaseRequestDTO{
    private String cmType;
    private long typeRev;

    public String getCmType() {
        return cmType;
    }

    public void setCmType(String cmType) {
        this.cmType = cmType;
    }

    public long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(long typeRev) {
        this.typeRev = typeRev;
    }
}
