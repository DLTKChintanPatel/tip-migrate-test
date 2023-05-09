// LINT_TAG DF46291BBFAE07E354FD7133B8C50495E7FE4F391A01EB521E58416CC2970EB2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CaStdLines;
import com.tiptech.tipqadatamodel.domain.CaTypeStdLnRel;
import java.util.List;

import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "CaStdLinesDAO")
@Transactional
public class CaStdLinesDAO {

    @Autowired
    private SessionFactory sessionFactory;
    
    public List<CaStdLines> getStandardText(List<String> businessUnitList, String caType, String useCaToStdText, String messagenum) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(CaStdLines.class);
        if(useCaToStdText.equalsIgnoreCase("T")){
            // todo: DetachedCriteria
            DetachedCriteria detachedCr = DetachedCriteria.forClass(CaTypeStdLnRel.class);
            detachedCr.add(Restrictions.in("businessUnit", businessUnitList));
            detachedCr.add(Restrictions.eq("caType", caType));
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("messagenum")));
            cr.add(Subqueries.propertyIn("messagenum", detachedCr));
        }
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        if (!StringHelper.isNullorEmpty(messagenum)) {
            cr.add(Restrictions.eq("messagenum", messagenum));
        }

        List<CaStdLines> caStdLines = cr.list();
        return caStdLines;
    }
}
