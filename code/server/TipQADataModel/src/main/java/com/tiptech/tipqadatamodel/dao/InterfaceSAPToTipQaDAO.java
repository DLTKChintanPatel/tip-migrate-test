// LINT_TAG 6DE2BB1688004FAC9A5163758796F31E4E4719E0480D0215474F999F606B822
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.util.EnumTypes;

import org.springframework.stereotype.Repository;

import jakarta.annotation.PostConstruct;


@Repository(value = "InterfaceSAPToTipQaDAO")
public class InterfaceSAPToTipQaDAO extends InterfaceERPToTipQaDAO {

    @PostConstruct
    public void getEBSConnection() throws Exception {
        getEBSConnection(EnumTypes.MRP_TYPE.SAP);
    }

}
