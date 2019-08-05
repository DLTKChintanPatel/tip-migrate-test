// LINT_TAG 2E37E790C7EE77236AEB67EB7866C4BD6DF9E45653BA1799916C6B4C3A464964
package com.tiptech.tipqadatamodel.dao;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;

public class InterfaceERPToTipQaDAO {


    final static Logger logger = LogManager.getLogger(InterfaceDeltekToTipQaDAO.class);

    @Autowired
    private InterfaceDAO interfaceDAO;

    public void getEBSConnection(EnumTypes.MRP_TYPE mrpType) throws Exception{
        List<InterfaceProfileToBuDTO> interfaceProfiles = interfaceDAO.getInterfaceProfilesByMrp(mrpType);

        for (InterfaceProfileToBuDTO interfaceProfile : interfaceProfiles) {
            if (!HostConnectionUtils.generateConnectionFactories(interfaceProfile)) {
                logger.error("Error generating connection factory for " + interfaceProfile.getSchemaName());
            }
        }
    }

    public Boolean isViewPresent(SessionFactory sessionFactory, String viewName, AgentInfoDTO agentInfo) {

        InterfaceProfileToBuDTO interfaceProfile = HostConnectionUtils.getHostInterfaceProfile(agentInfo);

        Session session = sessionFactory.openSession();

        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT * ");

        if (interfaceProfile.getInterfaceDbType().equals(EnumTypes.INTERFACE_DB_TYPE.ORACLE.getValue())) {
            sql.append(" FROM user_views ");
            sql.append(" WHERE view_name = :viewName ");
        } else if (interfaceProfile.getInterfaceDbType().equals(EnumTypes.INTERFACE_DB_TYPE.MSSQL.getValue())) {
            sql.append(" FROM sys.views ");
            sql.append(" WHERE object_id=OBJECT_ID(:viewName) ");
        }

        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("viewName", viewName);

        List<Object[]> viewList = query.list();

        Boolean isPresent = true;
        if (viewList.size() == 0) {
            isPresent = false;
        }
        session.close();
        return isPresent;
    }
}
