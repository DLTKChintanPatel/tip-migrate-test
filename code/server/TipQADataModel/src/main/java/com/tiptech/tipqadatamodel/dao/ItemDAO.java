package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.dto.ItemApprovalRequest;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class ItemDAO {

    @Autowired
    private SessionFactory sessionFactory;


    public List getItemApprovalResponse(ItemApprovalRequest itemApprovalRequest) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnUpperLevel.class);
        cr.add(Restrictions.eq("businessUnit", itemApprovalRequest.getBusinessUnit()));
        cr.add(Restrictions.eq("orderNum", itemApprovalRequest.getOrderNum()));
        cr.add(Restrictions.eq("partNum", itemApprovalRequest.getPartNum()));
        cr.add(Restrictions.eq("serials", itemApprovalRequest.getSerials()));

        List approvalList = cr.list();
        
        return approvalList;
    }
    
    public SnSetup getSnSetup(String businessUnit) {
        StringBuilder sb = new StringBuilder(200);
        sb.append("SELECT DFLT_SCRAP_OP_CODE ");
	sb.append("from SN_SETUP  ");
	sb.append("where (BUSINESS_UNIT = :BUSINESS_UNIT)  ");
	sb.append("and SNSETUP_SN = (select Max(SNSETUP_SN)  ");
	sb.append("        	      from SN_SETUP  ");
        sb.append("		     where BUSINESS_UNIT = :BUSINESS_UNIT) ");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.addEntity(SnSetup.class);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        SnSetup snSetup = (SnSetup)query.uniqueResult();
        return snSetup;
    }
    
    public GItemMaster getItemMaster(String workOrder, String businessUnit ) {
        StringBuilder sb = new StringBuilder(200);
        sb.append("Select PART_NUMBER, CONFIGURATION_REQUIRED, PRVNT_WO_CLOSE_OPEN_IP, PRVNT_WO_CLOSE_OPEN_NC, ");
        sb.append("PRVNT_WO_CLOSE_MISSING_CONFIG, PRVNT_WO_CLOSE_INCOMP_CONFIG, PRVNT_WO_CLOSE_DEVICE_CONFIG, ");
        sb.append("PRVNT_WO_CLOSE_ROUTED_QTY  ");
	sb.append("from G_ITEM_MASTER  gim ");
	sb.append("where gim.BUSINESS_UNIT = :BUSINESS_UNIT ");
	sb.append("and gim.PART_NUMBER = (Select PART_NUMBER  ");
	sb.append("		        from G_WORK_ORDERS  gwo");
        sb.append("		        where gwo.WORK_ORDER = :WORK_ORDER  ");
	sb.append("			  and gwo.BUSINESS_UNIT = :BUSINESS_UNIT) ");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("WORK_ORDER", workOrder);
        GItemMaster gItemMaster = (GItemMaster ) query.uniqueResult();
        return gItemMaster;
    }
}
