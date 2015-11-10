package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.dto.ItemApprovalRequest;
import com.tiptech.tipqadatamodel.dto.ItemApprovalResponse;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class ItemApprovalDAO {

    @Autowired
    private SessionFactory sessionFactory;

    private static final Logger log = LoggerFactory.getLogger(ItemApprovalDAO.class);

    public List getItemApprovalResponse(ItemApprovalRequest itemApprovalRequest) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnUpperLevel.class);
        cr.add(Restrictions.eq("businessUnit", itemApprovalRequest.getBusinessUnit()));
        cr.add(Restrictions.eq("orderNum", itemApprovalRequest.getOrderNum()));
        cr.add(Restrictions.eq("partNum", itemApprovalRequest.getPartNum()));
        cr.add(Restrictions.in("serials", itemApprovalRequest.getSerials()));

        log.debug("Yup, we're logging");
                
        List approvalList = cr.list();
        
        return approvalList;
    }
    
    public void setSessionFactory(SessionFactory sessionFactory) {
        this.sessionFactory = sessionFactory;
    }
}
