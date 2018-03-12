/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.QSavedQuery;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Paul
 */
@Repository( value = "SFEQueryDAO" )
@Transactional
public class SFEQueryDAO {

    final static Logger logger = LogManager.getLogger( SFEQueryDAO.class );

    public boolean saveMachineQuery ( String machineName, String login, String businessUnit, String conditions ) {
        //
        return false;
    }

    public boolean deleteMachineQuery ( String machineName, String login, String businessUnit, String conditions ) {
        //
        return false;
    }

    public QSavedQuery getMachineQuery ( String machineName, String login, String businessUnit ) {
        //
        String qType = "SFE_TI";

        return null;
    }

    // public List<QSavedQuery> getMachineQueries( String login, String businessUnit )
}
