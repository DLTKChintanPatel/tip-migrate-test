// LINT_TAG 1490C61B8F5AA4C90B32BD19FCC73CC7F1AB73E09ECF46141C48C52FB382954B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import org.springframework.stereotype.Repository;
import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;



/**
 * @author muntasir
 */
@Repository(value = "InterfaceDeltekToTipQaDAO")
public class InterfaceDeltekToTipQaDAO extends InterfaceERPToTipQaDAO {

    @PostConstruct
    public void getEBSConnection() throws Exception {
        getEBSConnection(EnumTypes.MRP_TYPE.DELTEK);
    }

    @PreDestroy
    public void destroy() {
        HostConnectionUtils.destroyConnectionFactories();
    }

}
