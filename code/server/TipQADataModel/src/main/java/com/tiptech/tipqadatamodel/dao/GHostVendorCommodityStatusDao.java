// LINT_TAG A3EF00FBB16D107BA5EC8CFBE8AB557A1CCEB53F5F3A8E7F582BB6A1F1121792
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostVendorCommodityStatus;
import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.domain.GProjectTask;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.sql.SQLException;
import java.util.List;
import java.util.Objects;


@Repository(value = "GHostVendorCommodityStatusDao")
@Transactional
public class GHostVendorCommodityStatusDao {
    
    final static Logger logger = LogManager.getLogger(GHostVendorCommodityStatusDao.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private AgentLog agentLog;
    
    public List<GHostVendorCommodityStatus> getHostVendorCommodityStatuses(String businessUnit, EnumTypes.MRP_TYPE mrpType){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GHostVendorCommodityStatus.class);
        cr.add(Restrictions.eq("hostMrpType", mrpType.getValue()));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("transtat", "R"));
        cr.add(Restrictions.neOrIsNotNull("hostOrganizationAsl", ""));
        cr.add(Restrictions.neOrIsNotNull("hostOrganizationVendor", ""));
        List<GHostVendorCommodityStatus> vendorCommodityStatuses = cr.list();
        return vendorCommodityStatuses;
    }
    

    
}
