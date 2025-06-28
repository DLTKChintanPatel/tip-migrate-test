// LINT_TAG EC86F71E341D2E96628BA7134C3B68C39F0057FCC2395D08B470A1776089C073
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GStandardText;
import com.tiptech.tipqadatamodel.dto.StandardRemarkDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository( value = "StandardRemarkDAO" )
@Transactional
public class StandardRemarkDAO extends BaseDAO {

    public List<StandardRemarkDTO> getStandardRemarks ( List<String> businessUnits, String moduleType ) throws Exception {
        if ( businessUnits == null ) {
            return null;//Malformed input.
        }
        //Build the query string:
        StringBuilder sql = new StringBuilder( 2048 );
        sql.append( "SELECT SHORT_DESC, BUSINESS_UNIT, STANDARD_TEXT_MTSN, ATTACHMENT_GRP, ATTACHMENT_GRP_TEMPLATE \n" );
        sql.append( "FROM G_STANDARD_TEXT \n" );
        sql.append( "WHERE R_STATUS = 'A' \n" );
        switch ( moduleType ) {
            case "IP":
                sql.append( "AND APPLIES_TO_IP_CRITERIA = 'T' \n" );
                break;
            case "SN":
                sql.append( "AND APPLIES_TO_SN_TEST_INSP = 'T' \n" );
                break;
            case "appliesToAmCriteria":
                sql.append( "AND APPLIES_TO_AM_CRITERIA = 'T' \n" );
                break;
            case "appliesToAmResult":
                sql.append( "AND APPLIES_TO_AM_RESULT = 'T' \n" );
                break;
            case "appliesToChCause":
                sql.append( "AND APPLIES_TO_CH_CAUSE = 'T' \n" );
                break;
            case "appliesToChClose":
                sql.append( "AND APPLIES_TO_CH_CLOSE = 'T' \n" );
                break;
            case "appliesToChComplaint":
                sql.append( "AND APPLIES_TO_CH_COMPLAINT = 'T' \n" );
                break;
            case "appliesToChEval":
                sql.append( "AND APPLIES_TO_CH_EVAL = 'T' \n" );
                break;
            case "appliesToChProduct":
                sql.append( "AND APPLIES_TO_CH_PRODUCT = 'T' \n" );
                break;
            case "appliesToGtCriteria":
                sql.append( "AND APPLIES_TO_GT_CRITERIA = 'T' \n" );
                break;
            case "appliesToGtResult":
                sql.append( "AND APPLIES_TO_GT_RESULT = 'T' \n" );
                break;
            case "appliesToIpCriteria":
                sql.append( "AND APPLIES_TO_IP_CRITERIA = 'T' \n" );
                break;
            case "appliesToIpFaiScope":
                sql.append( "AND APPLIES_TO_IP_FAI_SCOPE = 'T' \n" );
                break;
            case "appliesToIpResult":
                sql.append( "AND APPLIES_TO_IP_RESULT = 'T' \n" );
                break;
            case "appliesToRiCriteria":
                sql.append( "AND APPLIES_TO_RI_CRITERIA = 'T' \n" );
                break;
            case "appliesToRiResult":
                sql.append( "AND APPLIES_TO_RI_RESULT = 'T' \n" );
                break;
            case "appliesToSnTestInsp":
                sql.append( "AND APPLIES_TO_SN_TEST_INSP = 'T' \n" );
                break;
            default:
                break;
        }

        sql.append( "AND BUSINESS_UNIT IN :businessUnits \n" );
        sql.append( "ORDER BY SHORT_DESC \n" );
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery( sql.toString() );
        //Add parameters in:
        query.setParameterList( "businessUnits", businessUnits );
        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        List<StandardRemarkDTO> response = new ArrayList();
        //Convert query response to return type:
        for ( Object[] queryResponse : queryResponseList ) {
            response.add( new StandardRemarkDTO( queryResponse ) );
        }
        return response;
    }

    public List<GStandardText> getStandardText ( List<String> businessUnits, String shortDesc, String moduleType ) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        if ( !StringHelper.isNullorEmpty( shortDesc ) ) {
            if ( shortDesc.contains( "%" ) || shortDesc.contains( "_" ) ) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "shortDesc", shortDesc));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "shortDesc", shortDesc));
            }
        }
        if ( !StringHelper.isNullorEmpty( moduleType ) ) {
            conditions.add(new QueryCondition(ConditionType.EQ, moduleType, "T"));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "shortDesc"));

        List<GStandardText> response = queryList(GStandardText.class, conditions, orders, session);
        return response;
    }
}
