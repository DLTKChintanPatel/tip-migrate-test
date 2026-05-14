// LINT_TAG C1228ABEFEE4D21FF2A71861FAF1137D1D851D53A34A252A36FA9FF126091AFB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Id;
import jakarta.persistence.IdClass;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author mwi
 */
@IdClass(Ca6MPopupCodesRelId.class)
@Entity
@Table(name = "CA_6M_POPUP_CODES_REL")
public class Ca6MPopupCodesRel extends DomainBase{
    @Id
    @Column(name = "CA_6M_POPUP_PK", nullable = false)
    private long ca6MPopupPk;
    @Id
    @Column(name = "G_DLL_CODES_PK", nullable = false)
    private long gDllCodesPk;

    public long getCa6MPopupPk() {
        return ca6MPopupPk;
    }

    public void setCa6MPopupPk(long ca6MPopupPk) {
        this.ca6MPopupPk = ca6MPopupPk;
    }

    public long getgDllCodesPk() {
        return gDllCodesPk;
    }

    public void setgDllCodesPk(long gDllCodesPk) {
        this.gDllCodesPk = gDllCodesPk;
    }    
}