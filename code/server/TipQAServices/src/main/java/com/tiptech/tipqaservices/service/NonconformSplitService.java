// LINT_TAG A7F829B069F1141DE0857955F20068A4A2918C3B7F7BB770182C6A550FBE3793
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceTaskDAO;
import com.tiptech.tipqadatamodel.dao.RiTransactDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.IpTransact;
import com.tiptech.tipqadatamodel.domain.NcAppr;
import com.tiptech.tipqadatamodel.domain.NcCustomData;
import com.tiptech.tipqadatamodel.domain.NcDispManager;
import com.tiptech.tipqadatamodel.domain.NcSerialCreate;
import com.tiptech.tipqadatamodel.domain.NcSerialDisp;
import com.tiptech.tipqadatamodel.domain.NcSerialMaster;
import com.tiptech.tipqadatamodel.domain.NcTaskPlan;
import com.tiptech.tipqadatamodel.domain.NcTaskPlanHist;
import com.tiptech.tipqadatamodel.domain.Ncline;
import com.tiptech.tipqadatamodel.domain.NclineC;
import com.tiptech.tipqadatamodel.domain.NclineD;
import com.tiptech.tipqadatamodel.domain.NclineDHist;
import com.tiptech.tipqadatamodel.domain.NclineHist;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.NonconformHist;
import com.tiptech.tipqadatamodel.domain.RiTransact;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.domain.facade.MemoTextIntfc;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.NcReverseRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformSplitLetterRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformSplitLetterResponseDTO;
import com.tiptech.tipqaservices.dto.NonconformSplitTraceRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformSplitTraceResponseDTO;
import com.tiptech.tipqaservices.dto.NonconformanceGetRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableElementDTO;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import javax.swing.text.Document;
import javax.swing.text.rtf.RTFEditorKit;
import java.io.InputStream;
import java.math.BigDecimal;
import java.sql.Clob;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import com.tiptech.tipqaservices.dto.NonconformanceDTO;

/**
 *
 * @author Paul
 */
@Service(value = "NonconformSplitService")
@Scope("singleton")

public class NonconformSplitService {

    final static Logger logger = LogManager.getLogger(NonconformSplitService.class);
    final static String upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    @Autowired
    private InspectionDAO inspectionDAO;
    
    @Autowired
    private MemosDAO memosDAO;
    
    @Autowired
    private NonconformanceDAO nonconformanceDAO;
    
    @Autowired
    private RiTransactDAO riTransactDAO;

    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private UtilDAO utilDAO;

    @Autowired
    private NonconformanceService nonconformanceService;

    @Autowired
    private MemoService memoService;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private AgingService agingService;

    @Autowired
    private NonconformanceTaskDAO nonconformanceTaskDAO;

    private class HoldStructure {

        protected Nonconform ncRec;
        protected List<NcSerialMaster> serialMasterList;
        protected List<NcSerialCreate> serialCreateList;
        protected List<NcSerialDisp> serialDispList;
        protected List<Ncline> nclineList;
        protected List<NclineD> nclinesDList;
        protected List<NclineC> nclinesCList;
        protected List<NcCustomData> customDataList;

        public HoldStructure() {
        }
    }

    private BigDecimal getTotal(List<BigDecimal> list) {
        BigDecimal total = BigDecimal.ZERO;
        for(BigDecimal dec : list) {
            if(dec != null) {
                total = total.add(dec);
            }
        }
        return total;
    }

    private BigDecimal getTotalQty(List<TraceableElementDTO> splitList) {
        BigDecimal total = BigDecimal.ZERO;
        for(TraceableElementDTO elem : splitList) {
            total = total.add(elem.getQuantity());
        }
        return total;
    }

    private String getPaddedNcsn(long aNcsn) {
        String ncsn = String.valueOf(aNcsn);

        String paddedNcsn = "00000000".substring(ncsn.length()) + ncsn;

        return paddedNcsn;
    }

    private String getLetterFromIndex(int idx) {
        return upper.substring(idx, idx + 1);
    }

    private Map<String, List> buildLetters(List<NcSerialCreate> curCreates) {
        Map<String, List> curLetters = new HashMap<>();
        for(int j = 0; j < curCreates.size(); j++) {
            long sn = curCreates.get(j).getNcTransactSn();
            String let = curCreates.get(j).getNcLetter();
            List<Long> list = curLetters.get(let);
            if(list == null) {
                list = new ArrayList<>();
                curLetters.put(let, list);
            }
            list.add(sn);
        }
        return curLetters;
    }

    private Map<String, List> buildDispLetters(List<NcSerialDisp> dlist) {
        Map<String, List> curLetters = new HashMap<>();
        for(int j = 0; j < dlist.size(); j++) {
            long sn = dlist.get(j).getNcTransactSn();
            String let = dlist.get(j).getNcLetter();
            long line = dlist.get(j).getLineNumber();
            String key = let + getPaddedNcsn(line);
            List<Long> list = curLetters.get(key);
            if(list == null) {
                list = new ArrayList<>();
                curLetters.put(key, list);
            }
            list.add(sn);
        }
        return curLetters;
    }
    
    private NcSerialMaster getSerialMaster(List<NcSerialMaster> mlist, long transSn) {
        NcSerialMaster result = null;
        if(transSn == 0 || mlist == null || mlist.isEmpty()) {
            return result;
        }
        for(NcSerialMaster mast : mlist) {
            if(mast.getNcTransactSn() == transSn) {
                result = mast;
                break;
            }
        }
        return result;
    }

    private Ncline getLetterLine(List<Ncline> lineList, String letter) {
        Ncline result = null;
        if(letter == null || lineList == null || lineList.isEmpty()) {
            return result;
        }
        for(Ncline line : lineList) {
            if(letter.equals(line.getNcLetter())) {
                result = line;
                break;
            }
        }
        return result;
    }

    private NclineC getLetterLineC(List<NclineC> lineList, String letter) {
        NclineC result = null;
        if(letter == null || lineList == null || lineList.isEmpty()) {
            return result;
        }
        for(NclineC line : lineList) {
            if(letter.equals(line.getNcLetter())) {
                result = line;
                break;
            }
        }
        return result;
    }

//    private NclineD getLetterLineD(List<NclineD> lineList, String key) {
//        String letter = key.substring(0, 1);
//        String numStr = StringHelper.extractEndingNumber(key);
//        long lineNum = Long.getLong(numStr);
//        return getLetterLineD(lineList, letter, lineNum);
//    }

    private NclineD getLetterLineD(List<NclineD> lineList, String letter, long lineNum) {
        NclineD result = null;
        if(letter == null || lineList == null || lineList.isEmpty()) {
            return result;
        }
        for(NclineD line : lineList) {
            if(letter.equals(line.getNcLetter()) && lineNum == line.getLineNumber()) {
                result = line;
                break;
            }
        }
        return result;
    }

    private NcSerialCreate getSerialCreate(List<NcSerialCreate> myList, String letter, long transactSn) {
        NcSerialCreate result = null;
        if(transactSn == 0 || StringUtils.isEmpty(letter) ||  myList == null || myList.isEmpty()) {
            return result;
        }
        for(NcSerialCreate sc : myList) {
            if(transactSn == sc.getNcTransactSn() && letter.equals(sc.getNcLetter())) {
                result = sc;
                break;
            }
        }
        return result;
    }
    
    private NcSerialDisp getSerialDisp(List<NcSerialDisp> myList, String letter, long lineNum, long transactSn) {
        NcSerialDisp result = null;
        if(transactSn == 0 || lineNum == 0 || StringUtils.isEmpty(letter) || myList == null || myList.isEmpty()) {
            return result;
        }
        for(NcSerialDisp sd : myList) {
            if(transactSn == sd.getNcTransactSn() && letter.equals(sd.getNcLetter()) && lineNum == sd.getLineNumber()) {
                result = sd;
                break;
            }
        }
        return result;
    }
    
    private void updateRiTransact(Session session, long newNcsn, String busUnit, long transSn, BigDecimal newNcQty) throws Exception {
        if(transSn > 0) {
            RiTransact res = riTransactDAO.getRiTransactByTransactSn(session, busUnit, transSn);
            if (res != null && res.getQtySn() != null) {
                BigDecimal remainingQty = res.getQtySn().subtract(newNcQty);
                res.setQtySn(remainingQty);
                riTransactDAO.saveRiTransact(session, res);

                // new row in RI for split NC
                RiTransact rTransNew = new RiTransact();
                String[] excludedProperties = {"riTransactPk", "qtySn", "riTransactSn", "dateTransact"};
                BeanUtils.copyProperties(res, rTransNew, excludedProperties);
                rTransNew.setRiTransactPk(0);
                rTransNew.setRiTransactSn(0);
                rTransNew.setQtySn(newNcQty);
                rTransNew.setDateTransact(dateUtils.getCurrentUTCDate());
                rTransNew.setRevision(1);
                rTransNew.setRiNcsn(newNcsn);
                riTransactDAO.saveRiTransact(session, rTransNew);

                // update MOD_LINK_TRANSACT_SN in NC_SERIAL_MASTER for new NC record.
                long modLinkTransactSn = rTransNew.getRiTransactSn();
                List<NcSerialMaster> ncSerialMasterList = nonconformanceDAO.getNcSerialMasters(session, newNcsn, busUnit);
                NcSerialMaster ncSerialMaster = null;
                if (ncSerialMasterList.size()>0) {
                    ncSerialMaster = ncSerialMasterList.get(0);
                    ncSerialMaster.setModLinkTransactSn(modLinkTransactSn);
                    nonconformanceDAO.writeNcSerialMaster(session, ncSerialMaster, false);
                }
            }
        }
    }
    
    private void updateIpTransact(Session session, long newNcsn, String busUnit, long transSn) {
        if(transSn > 0) {
            IpTransact res = inspectionDAO.getIpTransactByTransactSn(session, busUnit, transSn);
            res.setChildNcsn(newNcsn);
        }
    }
    
    private void copyApprovals(Session session,  List<NcAppr> alist, long toNcsn) {
        String[] exclude = { "ncApprPk", "ncsn" };
        for(NcAppr oldAppr : alist) {
            NcAppr newAppr = new NcAppr();
            copyProperties(oldAppr, newAppr, exclude);
            newAppr.setNcsn(toNcsn);
            session.save(newAppr);
        }
    }
    
    @Transactional
    public NonconformSplitTraceResponseDTO splitTraceable(NonconformSplitTraceRequestDTO req) throws Exception {
        NonconformSplitTraceResponseDTO response = new NonconformSplitTraceResponseDTO();
        NonconformanceGetRequestDTO ncReq = null;
        List<TraceableElementDTO> splitList = req.getSplitList();
        String busUnit = req.getBusinessUnit();

        Session session = sessionFactory.getCurrentSession();

        Nonconform ncOrig = nonconformanceDAO.getNonconformance(session, req.getNcsn(), busUnit);
        if(ncOrig == null) {
            throw new IllegalArgumentException("NCSN Not Found");
        }
        BigDecimal splitNcQty = getTotalQty(splitList);
        BigDecimal newQtyNc = ncOrig.getNcQtyNc().subtract(splitNcQty);
        ncOrig.setNcQtyNc(newQtyNc);
        
        List<NcAppr> apprList = nonconformanceDAO.getNcApprovals(session, ncOrig.getNcsn(), busUnit);
        String memoAdd = null;
        if(apprList.size() > 0) {
            memoAdd = "Split From Nonconformance (" + ncOrig.getNcnumber() + ") \n";
        }
        
        List<NcCustomData> cdList = nonconformanceDAO.getNcCustomData(session, ncOrig.getNcsn(), busUnit, "ncIdentification", null, 0);

        List<HoldStructure> ncNew = new ArrayList<>();

        // copy ncsn. How many times?
        int numCopies = 1;
        boolean singleNC = "T".equals(req.getSplitToSingle());
        if(!singleNC) {
            numCopies = splitList.size();
        }

        Set<String> excludeSet = PropertyHelper.getNullPropertyNamesSet(ncOrig);
        excludeSet.add("ncsn");
        excludeSet.add("ncnumber");
        excludeSet.add("ncQtyNc");
        excludeSet.add("splitFromNc");
        excludeSet.add("ncStatus");
        String[] exclude = new String[excludeSet.size()];
        exclude = excludeSet.toArray(exclude);

        String[] cdExclude = {"ncCustomDataPk", "ncsn", "ncLetter", "ncLine", "revision"};
        List<NcSerialMaster> origSmList = nonconformanceDAO.getNcSerialMasters(session, ncOrig.getNcsn(), busUnit);

        for(int i = 0; i < numCopies; i++) {
            Nonconform nc = new Nonconform();
            copyProperties(ncOrig, nc, exclude);
            nc.setSplitFromNc(ncOrig.getNcnumber());
            nc.setNcStatus("NEW");
            // compute ncQtyNc
            if(numCopies > 1) {
                nc.setNcQtyNc(splitList.get(i).getQuantity());
            } else {
                nc.setNcQtyNc(splitNcQty);
            }
            long newNcsn = nonconformanceDAO.writeNonconformance(session, nc, true);
            // write aging
            agingService.saveAgingInfo("NC", newNcsn, "-", nc.getNcStatus(),
                    nc.getNcWhoResp(), nc.getNcDeptResp(), nc.getNcRev(),
                    null,  userInfo.getLoginId(),userInfo.getBusinessUnit());

            // copy approvals if we have any
            if(apprList.size() > 0) {
                copyApprovals(session, apprList, nc.getNcsn());
                // update NONCONFORM.APPROVAL_MTSN, prepend memoAdd
                long existMtsn = 0;
                String newText = memoAdd;
                if(nc.getApprovalMtsn() != null && nc.getApprovalMtsn() > 0) {
                    // get exising
                    existMtsn = nc.getApprovalMtsn();
                    MemoTextIntfc mi = memosDAO.getMemoText(session, busUnit, "NC", null, existMtsn, false);
                    Clob mt = mi.getMemoText();
                    String t = mt.getSubString(1, (int) mt.length());
                    String text = null;

                    if (t.startsWith("{\\rtf1")) {
                        try( InputStream inForText = mt.getAsciiStream()) {
                            RTFEditorKit rtfParser = new RTFEditorKit();
                            Document document = rtfParser.createDefaultDocument();
                            rtfParser.read(inForText, document, 0);
                            text = document.getText(0, document.getLength());
                            newText = memoAdd + text;
                        } catch (Exception e) {
                            logger.error(e.getMessage(), e);
                            throw e;
                        }
                    } else {
                        newText = memoAdd + t;
                    }

                }
                long tm = memosDAO.updateMemo(session, "NC", newText, busUnit, existMtsn);
                nc.setApprovalMtsn(tm);
            }

            HoldStructure hs = new HoldStructure();
            hs.ncRec = nc;
            ncNew.add(hs);

            //copy custom data
            for(NcCustomData cd : cdList) {
                NcCustomData newCd = new NcCustomData();
                copyProperties(cd, newCd, cdExclude);
                newCd.setNcsn(nc.getNcsn());
                newCd.setRevision(1);
                nonconformanceDAO.saveNcCustomData(session, newCd);
                List<NcCustomData> ncCdList = hs.customDataList;
                if(ncCdList == null) {
                    ncCdList = new ArrayList<>();
                    hs.customDataList = ncCdList;
                }
                ncCdList.add(newCd);
            }
        }

        // build serialMasters, letters, serialCreates, serialDisps
        Map<Long, Long> oldNewSm = new HashMap<>();
        String[] smexclude = {"ncsn", "ncTransactSn"};

        // each of the split traceable items will go to one place, either individual nonconform, or combined to a single nonconform
        for(int i = 0; i < splitList.size(); i++) {
            NcSerialMaster origSm = getSerialMaster(origSmList, splitList.get(i).getTransactSn());
            NcSerialMaster newSm = new NcSerialMaster();
            copyProperties(origSm, newSm, smexclude);
            List<NcSerialMaster> smList = null;
            Nonconform nc = null;
            if(numCopies > 1) {
                nc = ncNew.get(i).ncRec;
                newSm.setNcsn(nc.getNcsn());
                smList = ncNew.get(i).serialMasterList;
                if(smList == null) {
                    smList = new ArrayList<NcSerialMaster>();
                    ncNew.get(i).serialMasterList = smList;
                }
            } else {
                nc = ncNew.get(0).ncRec;
                newSm.setNcsn(nc.getNcsn());
                smList = ncNew.get(0).serialMasterList;
                if(smList == null) {
                    smList = new ArrayList<NcSerialMaster>();
                    ncNew.get(0).serialMasterList = smList;
                }
            }
            nonconformanceDAO.writeNcSerialMaster(session, newSm, true);
            smList.add(newSm);
            oldNewSm.put(origSm.getNcTransactSn(), newSm.getNcTransactSn());
            if(origSm.getModLinkFrom() != null) {
                switch(origSm.getModLinkFrom()) {
                    case "RI":
                        updateRiTransact(session, nc.getNcsn(), busUnit, origSm.getModLinkTransactSn(), nc.getNcQtyNc());
                        break;
                    case "IP":
                        updateIpTransact(session, nc.getNcsn(), busUnit, origSm.getModLinkTransactSn());
                        break;
                    default:
                        // Do nothing
                        break;
                }
            }
        }

        // which letters do we create/copy?
        // this gets the current nonconforms NcSerialCreate records, and build a letter structure from it
        List<NcSerialCreate> curCreates = nonconformanceDAO.getNcSerialCreates(session, req.getNcsn(), busUnit);
        Map<String, List> curCreateLetters = buildLetters(curCreates);

        List<NcSerialDisp> curDisps = nonconformanceDAO.getNcSerialDispList(session, req.getNcsn(), busUnit);
        Map<String, List> curDispLetters = buildDispLetters(curDisps);

        // letList will have the sorted letters of the current nonconform
        List<String> letList = new ArrayList<>();
        letList.addAll(curCreateLetters.keySet());
        Collections.sort(letList);

        // go across current list and figure out which letters have items moving to new nonconforms, this will give us a
        // newLetters list which only has those items moving, so also only having the letters needed.
        Map<String, List> newLetters = new HashMap<>();
        // iterating the current letters
        for(String let : letList) {
            List<Long> curList = curCreateLetters.get(let);
            // we are going to iterate the list of serial masters that are moving
            for(Long key : oldNewSm.keySet()) {
                if(curList.contains(key)) {
                    // if found add the letter and the ncTransactSn to the new list
                    List<Long> newLetList = newLetters.get(let);
                    if(newLetList == null) {
                        newLetList = new ArrayList<Long>();
                        newLetters.put(let, newLetList);
                    }
                    newLetList.add(key);
                }
            }
        }

        // moveLetList will have the sorted letters that are moving over
        List<String> moveLetList = new ArrayList<>();
        moveLetList.addAll(newLetters.keySet());
        Collections.sort(moveLetList);

        // dispKeyList will have the sorted keys (letter lineNum) from curDispLetters
        List<String> dispKeyList = new ArrayList<>();
        dispKeyList.addAll(curDispLetters.keySet());
        Collections.sort(dispKeyList);

        // newDispLetters will have those disposition serials that are moving
        Map<String, List> newDispLetters = new HashMap<>();

        for(String key : dispKeyList) {
            List<Long> curList = curDispLetters.get(key);
            for(Long old : oldNewSm.keySet()) {
                if(curList.contains(old)) {
                    List<Long> newLetList = newDispLetters.get(key);
                    if(newLetList == null) {
                        newLetList = new ArrayList<Long>();
                        newDispLetters.put(key, newLetList);
                    }
                    newLetList.add(old);
                }
            }
        }
        // find out who will be empty
        for(String key : dispKeyList) {
            List<Long> curTrans = curDispLetters.get(key);
            List<Long> moveTrans = newDispLetters.get(key);
            if(moveTrans != null) {
                for(Long move : moveTrans) {
                    curTrans.remove(move);
                }
            }
        }

        List<String> moveDispList = new ArrayList<>();
        moveDispList.addAll(newDispLetters.keySet());
        Collections.sort(moveDispList);
        //

        // get NCLINE records for current nonconform
        List<Ncline> curLines = nonconformanceDAO.getNclines(session, req.getNcsn(), busUnit);
        List<NclineC> curCLines = nonconformanceDAO.getNclinesCaCo(session, req.getNcsn(), busUnit);
        List<NclineD> curDLines = nonconformanceDAO.getNclinesD(session, req.getNcsn(), busUnit, null);

        String[] lexclude = {"ncLetter", "nclinePk", "ncsn", "revision", "lineQty", "defectQty"};
        String[] lcexclude = {"ncLetter", "nclineCPk", "ncsn", "revision"};
        String[] ldexclude = {"ncLetter", "nclineDPk", "ncsn", "revision"};
        String[] mexclude = {"ncLetter", "ncDispManagerPk", "ncsn", "lineNumber"}; 
        for(HoldStructure rec : ncNew) {
            List<Long> smTransSnList = rec.serialMasterList.stream().map(sm -> sm.getNcTransactSn()).collect(Collectors.toList());
            int idx = -1;
            for(String let : moveLetList) {
                // check if -this- letter is moving for the current 'new' nonconform
                List<Long> thisLetterTransSnList = newLetters.get(let);
                List<Long> oldPresent = thisLetterTransSnList.stream().filter(o -> smTransSnList.contains(oldNewSm.get(o))).collect(Collectors.toList());
                if(oldPresent.isEmpty()) {
                    continue;
                }

                // it is, get me a copy of the ncline
                idx++;

                Ncline curLine = getLetterLine(curLines, let);
                NclineC curLineC = getLetterLineC(curCLines, let);

                List<NcCustomData> lineCdList = nonconformanceDAO.getNcCustomData(session, ncOrig.getNcsn(), busUnit, "ncDiscrepancy", let, 0);

                Ncline newLine = new Ncline();
                copyProperties(curLine, newLine, lexclude);
                newLine.setNcsn(rec.ncRec.getNcsn());
                String newLetter = getLetterFromIndex(idx);
                newLine.setNcLetter(newLetter);
                newLine.setRevision(1);
                BigDecimal qty = getTotalQty(splitList.stream().filter(sm -> oldPresent.contains(sm.getTransactSn())).collect(Collectors.toList()));
                newLine.setLineQty(qty);
                newLine.setDefectQty(qty);
                nonconformanceDAO.writeNcLine(session, newLine, true);

                List<Ncline> newLineList = rec.nclineList;
                if(newLineList == null) {
                    newLineList = new ArrayList<Ncline>();
                    rec.nclineList = newLineList;
                }
                newLineList.add(newLine);

                // copy custom data for the line
                for(NcCustomData cd : lineCdList) {
                    NcCustomData newCd = new NcCustomData();
                    copyProperties(cd, newCd, cdExclude);
                    newCd.setNcsn(rec.ncRec.getNcsn());
                    newCd.setRevision(1);
                    newCd.setNcLetter(newLetter);
                    nonconformanceDAO.saveNcCustomData(session, newCd);
                }

                // Create new NcSerialCreate entries for this letter
                for(Long tsn : oldPresent) {
                    NcSerialCreate curSC = getSerialCreate(curCreates, let, tsn);

                    NcSerialCreate newSerialCreate = new NcSerialCreate();

                    newSerialCreate.setNcsn(rec.ncRec.getNcsn());
                    newSerialCreate.setNcLetter(newLetter);
                    newSerialCreate.setQuantity(curSC.getQuantity());
                    newSerialCreate.setBusinessUnit(busUnit);
                    newSerialCreate.setNcTransactSn(oldNewSm.get(tsn));

                    nonconformanceDAO.writeNcSerialCreate(session, newSerialCreate, true);
                    if(rec.serialCreateList == null) {
                        rec.serialCreateList = new ArrayList<NcSerialCreate>();
                    }
                    rec.serialCreateList.add(newSerialCreate);
                }

                // copy lineC if it exists
                if(curLineC != null) {
                    NclineC newLineC = new NclineC();
                    copyProperties(curLineC, newLineC, lcexclude);
                    newLineC.setNcsn(rec.ncRec.getNcsn());
                    newLineC.setNcLetter(newLetter);
                    newLineC.setRevision(1);
                    nonconformanceDAO.writeNcLineCaCo(session, newLineC);

                    List<NclineC> newLineCList = rec.nclinesCList;
                    if(newLineCList == null) {
                        newLineCList = new ArrayList<NclineC>();
                        rec.nclinesCList = newLineCList;
                    }
                    newLineCList.add(newLineC);

                    List<NcCustomData> lineCdListC = nonconformanceDAO.getNcCustomData(session, ncOrig.getNcsn(), busUnit, "ncCauseCorrectiveAction", let, 0);
                    for(NcCustomData cd : lineCdListC) {
                        NcCustomData newCd = new NcCustomData();
                        copyProperties(cd, newCd, cdExclude);
                        newCd.setNcsn(rec.ncRec.getNcsn());
                        newCd.setRevision(1);
                        newCd.setNcLetter(newLetter);
                        nonconformanceDAO.saveNcCustomData(session, newCd);
                    }
                }

                // Deal with NclineD
                List<String> lineDmoveList = moveDispList.stream().filter(c -> c.startsWith(let)).collect(Collectors.toList());
                long didx = 0;
                for(String key : lineDmoveList) {
                    String dlet = key.substring(0, 1);
                    String dnumStr = StringHelper.extractEndingNumber(key);
                    long dlineNum = Long.parseLong(dnumStr);
                    NclineD curLineD = getLetterLineD(curDLines, dlet, dlineNum);
                    if(curLineD != null) {
                        didx++;
                        
                        NclineD newLineD = new NclineD();
                        copyProperties(curLineD, newLineD, ldexclude);
                        newLineD.setNcsn(rec.ncRec.getNcsn());
                        newLineD.setNcLetter(newLetter);
                        newLineD.setRevision(1);
                        newLineD.setLineNumber(didx);

                        List<Long> transList = newDispLetters.get(key);
                        // create new serialDisp entries
                        List<BigDecimal> decList = new ArrayList<>();
                        for(Long transSn : transList) {
                            // get current Session session, long ncsn, String letter, long transSn, String busUnit, long lineNum
                            NcSerialDisp oldT = getSerialDisp(curDisps, dlet, dlineNum, transSn);

                            NcSerialDisp nd = new NcSerialDisp();
                            nd.setNcsn(rec.ncRec.getNcsn());
                            nd.setBusinessUnit(busUnit);
                            nd.setNcLetter(newLetter);
                            nd.setLineNumber(didx);
                            nd.setNcTransactSn(oldNewSm.get(transSn));
                            nd.setQuantity(oldT.getQuantity());
                            decList.add(oldT.getQuantity());

                            nonconformanceDAO.writeNcSerialDisp(session, nd);
                        }
                        newLineD.setLineQty(getTotal(decList));
                        
                        if(curDispLetters.get(key).isEmpty()) {
                            // we need to move the history over
                            newLineD.setRevision(curLineD.getRevision() + 1);
                        }

                        nonconformanceDAO.writeNclineD(session, newLineD);

                        // Begin NC Task Plan Migration if required
                        if (req.isCopyNcTaskPlan()) {
                            // Migrate NC Task Plan
                            List<NcTaskPlanHist> ncTaskPlanHistsFromDb = nonconformanceTaskDAO.getNcTaskPlanHistsFromDb(curLineD.getBusinessUnit(), curLineD.getNcsn(), Arrays.asList(curLineD.getNcLetter()), new long[] { curLineD.getLineNumber() });

                            Map<Long, Long> tpsnMap = new HashMap<>();
                            // Migrate NC Task Plan Hist for Audit Trail preservation
                            String[] ignoredHistProperties = {"ncTaskPlanHistPk", "ncsn", "ncLetter", "lineNumber", "tpsn"};
                            for (NcTaskPlanHist ntph: ncTaskPlanHistsFromDb) {
                                NcTaskPlanHist newNcTaskPlanHist = new NcTaskPlanHist();
                                BeanUtils.copyProperties(ntph, newNcTaskPlanHist, ignoredHistProperties);
                                newNcTaskPlanHist.setNcsn(rec.ncRec.getNcsn());
                                newNcTaskPlanHist.setNcLetter(newLetter);
                                newNcTaskPlanHist.setLineNumber(didx);

                                if(tpsnMap.get(ntph.getTpsn()) == null) {
                                    ZNextId zNextIdNonconform = null;
                                    zNextIdNonconform = nonconformanceTaskDAO.getNext("NC_TASK_PLAN", curLineD.getBusinessUnit(), "TPSN");
                                    tpsnMap.put(ntph.getTpsn(), zNextIdNonconform.getNextId());
                                }

                                newNcTaskPlanHist.setTpsn(tpsnMap.get(ntph.getTpsn()));

                                nonconformanceTaskDAO.saveOrUpdate(newNcTaskPlanHist);
                            }

                            List<NcTaskPlan> ncTaskPlansFromDb = nonconformanceTaskDAO.getNcTaskPlansFromDb(curLineD.getBusinessUnit(), curLineD.getNcsn(), Arrays.asList(curLineD.getNcLetter()), new long[] { curLineD.getLineNumber() });

                            String[] ignoredProperties = {"ncTaskPlanPk", "ncsn", "ncLetter", "lineNumber", "tpsn"};
                            for (NcTaskPlan ntp : ncTaskPlansFromDb) {
                                // copy properties into a new NcTaskPlan
                                NcTaskPlan newNcTaskPlan = new NcTaskPlan();
                                BeanUtils.copyProperties(ntp, newNcTaskPlan, ignoredProperties);
                                newNcTaskPlan.setNcsn(rec.ncRec.getNcsn());
                                newNcTaskPlan.setNcLetter(newLetter);
                                newNcTaskPlan.setLineNumber(didx);

                                if(tpsnMap.get(ntp.getTpsn()) == null) {
                                    ZNextId zNextIdNonconform = null;
                                    zNextIdNonconform = nonconformanceTaskDAO.getNext("NC_TASK_PLAN", curLineD.getBusinessUnit(), "TPSN");
                                    tpsnMap.put(ntp.getTpsn(), zNextIdNonconform.getNextId());
                                }

                                newNcTaskPlan.setTpsn(tpsnMap.get(ntp.getTpsn()));

                                // No need to delete old NcTaskPlan or manually create NcTaskPlanHist record as saveNcTaskPlan method handles properly
                                nonconformanceTaskDAO.saveOrUpdate(newNcTaskPlan);
                            }
                        }
                        
                        List<NcCustomData> lineCdListD = nonconformanceDAO.getNcCustomData(session, ncOrig.getNcsn(), busUnit, "ncDisposition", dlet, dlineNum);
                        for(NcCustomData cd : lineCdListD) {
                            NcCustomData newCd = new NcCustomData();
                            copyProperties(cd, newCd, cdExclude);
                            newCd.setNcsn(rec.ncRec.getNcsn());
                            newCd.setRevision(1);
                            newCd.setNcLetter(newLetter);
                            newCd.setNcLine(didx);
                            nonconformanceDAO.saveNcCustomData(session, newCd);
                        }
                        
                        if(curDispLetters.get(key).isEmpty()) {
                            // we need to move the history over
                            nonconformanceDAO.moveNclineDHist(session, busUnit, ncOrig.getNcsn(), rec.ncRec.getNcsn(), dlet, newLetter, dlineNum, didx);
//                            nonconformanceDAO.deleteNclineD(session, curLineD);
                        } else {
                            //need new ncSerialDisp.setQuantity
                            List<Long> dkeyList = curDispLetters.get(key);
                            List<BigDecimal> letDecList = new ArrayList<>();
                            for(Long transId : dkeyList) {
                                NcSerialDisp res = getSerialDisp(curDisps, let, dlineNum, transId);
                                letDecList.add(res.getQuantity());
                            }
                            BigDecimal updQty = getTotal(letDecList);
                            curLineD.setLineQty(updQty);
                        }
                        
                        // do NC_DISP_MANAGER TODO
                        NcDispManager oldMgr = nonconformanceDAO.getNcDispManager(session, req.getNcsn(), dlet, dlineNum, busUnit);
                        if( oldMgr != null ) {
                            NcDispManager newMgr = new NcDispManager();
                            copyProperties(oldMgr, newMgr, mexclude);
                            newMgr.setNcsn(rec.ncRec.getNcsn());
                            newMgr.setNcLetter(newLetter);
                            newMgr.setLineNumber(didx);
                            if(curDispLetters.get(key).isEmpty()) {
                                newMgr.setRevision(oldMgr.getRevision() + 1);
                            } else {
                                newMgr.setRevision(1L);
                            }
                            newMgr.setWhoModified(userInfo.getLoginId());
                            newMgr.setDateModified(utilDAO.getCurrentUTCDate());
                            nonconformanceDAO.writeNcDispManager(session, newMgr);
                            if(curDispLetters.get(key).isEmpty()) {
                                nonconformanceDAO.moveNcDispManagerHist(session, busUnit, ncOrig.getNcsn(), rec.ncRec.getNcsn(), dlet, newLetter, dlineNum, didx);
                                nonconformanceDAO.deleteNcDispManager(session, oldMgr);
                            }
                        }
                        if(curDispLetters.get(key).isEmpty()) {
                            nonconformanceDAO.deleteNclineD(session, curLineD);
                        }
                    }
                }
            }
        }

        // Are there any letters that are going away?
        // curCreateLetters vs. newLetters
        for(String let : letList) {
            List<Long> curTrans = curCreateLetters.get(let);
            List<Long> moveTrans = newLetters.get(let);
            if(moveTrans != null) {
                for(Long move : moveTrans) {
                    curTrans.remove(move);
                }
            }
            // fix Ncline qty/defect 
            Ncline curLine = getLetterLine(curLines, let);
            if(curTrans.isEmpty()) {
                // remove ncline for let
                nonconformanceDAO.deleteNcline(session, curLine);
                // remove nclineC for let
                NclineC curLineC = getLetterLineC(curCLines, let);
                if(curLineC != null) {
                    nonconformanceDAO.deleteNclineC(session, curLineC);
                }
            } else {
                BigDecimal qty = getTotal(origSmList.stream().filter(c -> curTrans.contains(c.getNcTransactSn())).map(c -> c.getQuantity()).collect(Collectors.toList()));
                curLine.setLineQty(qty);
                curLine.setDefectQty(qty);
            }
        }
        
        //
        List<Long> removeTransSnList = splitList.stream().map(c -> c.getTransactSn()).collect(Collectors.toList());

        nonconformanceDAO.removeSerialItems(session, "NC_SERIAL_CREATE", ncOrig.getNcsn(), busUnit, removeTransSnList);
        nonconformanceDAO.removeSerialItems(session, "NC_SERIAL_DISP", ncOrig.getNcsn(), busUnit, removeTransSnList);
        nonconformanceDAO.removeSerialItems(session, "NC_SERIAL_MASTER", ncOrig.getNcsn(), busUnit, removeTransSnList);
        session.flush();

        // fix up numbering in the Old NclineD's 
//        curDLines = nonconformanceDAO.getNclinesD(session, req.getNcsn(), busUnit);
//        if(curDLines != null && !curDLines.isEmpty()) {
//            for(NclineD nclineD : curDLines){
//                
//            }
//        }
        
//            String lastLetter = curDLines.get(0).getNcLetter();
//            String curLetter;
//            long lastNum = 0;
//            long curNum;
//            for(int i = 0; i < curDLines.size(); i++) {
//                NclineD current = curDLines.get(i);
//                curLetter = current.getNcLetter();
//                if(!curLetter.equals(lastLetter)) {
//                    lastNum = 0;
//                    lastLetter = curLetter;
//                }
//                curNum = current.getLineNumber();
//                if(curNum != (lastNum + 1)) {
//                    // we need to move
//                    lastNum++;
//                    long ncsn = current.getNcsn();
//                    nonconformanceDAO.moveNclineD(session, busUnit, ncsn, ncsn, curLetter, curLetter, curNum, lastNum);
//                    nonconformanceDAO.moveNclineDHist(session, busUnit, ncsn, ncsn, curLetter, curLetter, curNum, lastNum);
//                    nonconformanceDAO.moveNcDispManager(session, busUnit, ncsn, ncsn, curLetter, curLetter, curNum, lastNum);
//                    nonconformanceDAO.moveNcDispManagerHist(session, busUnit, ncsn, ncsn, curLetter, curLetter, curNum, lastNum);
//                }
//            }
//        }
        session.flush();

        //update splitToNcnumber and description message
        if (req.isSplitFromDisposition()) {
            for (String let : moveLetList) {
                List<NclineD> movingDLines = getNclineDsForLetter(curDLines, let, null);
                for (NclineD nclineD : movingDLines) {
                    String dispKey = nclineD.getNcLetter() + getPaddedNcsn(nclineD.getLineNumber());
                    if (curDispLetters.get(dispKey) == null || curDispLetters.get(dispKey).isEmpty()) {
                        continue; // already deleted (all serials moved out), skip
                    }
                    String message = (nclineD.getDispMtsn() != null) ?
                            memoService.getMemoText(new MemoRequestDTO("NC", let, nclineD.getDispMtsn()), req.getBusinessUnit()).getText() : "";
                    message = getDiscripancyText(message, ncNew, ncOrig);
                    long dispMtsn = memoService.saveMemo("NC", req.getBusinessUnit(), message, 0L);
                    if (ncNew.size() > 1) {
                        nclineD.setSplitToNcnumber("MULTIPLE");
                    } else {
                        if (nclineD.getSplitToNcnumber() == null) {
                            nclineD.setSplitToNcnumber(ncNew.get(0).ncRec.getNcnumber());
                        } else {
                            nclineD.setSplitToNcnumber("MULTIPLE");
                        }
                    }
                    nclineD.setDispMtsn(dispMtsn);
                    nclineD.setRevision(nclineD.getRevision() + 1);
                    nonconformanceDAO.updateNclineD(session, nclineD);
                }
            }
        } else {
            for (String let : moveLetList) {
                Ncline ncline = nonconformanceDAO.getNcline(req.getNcsn(), let, req.getBusinessUnit());
                String comment = ((ncline != null && ncline.getNclineMtsn() != null) ?
                        memoService.getMemoText(new MemoRequestDTO("NC", let, ncline.getNclineMtsn()), req.getBusinessUnit()).getText() : "");
                comment = getDiscripancyText(comment, ncNew, ncOrig);
                long mtsn = memoService.saveMemo("NC", req.getBusinessUnit(), comment, 0L);
                if (ncline != null) {
                    if (ncNew.size() > 1) {
                        ncline.setSplitToNcnumber("MULTIPLE");
                    } else {
                        if (ncline.getSplitToNcnumber() == null) {
                            ncline.setSplitToNcnumber(ncNew.get(0).ncRec.getNcnumber());
                        } else {
                            ncline.setSplitToNcnumber("MULTIPLE");
                        }
                    }
                    ncline.setRevision(ncline.getRevision() + 1);
                    ncline.setNclineMtsn(mtsn);
                    nonconformanceDAO.writeNcLine(session, ncline, false);
                }
            }
        }

        ncReq = new NonconformanceGetRequestDTO();
        ncReq.setNcsn(req.getNcsn());
        ncReq.setncnumber(ncOrig.getNcnumber());
        ncReq.setBusinessUnit(req.getBusinessUnit());
        ncReq.setLoginId(userInfo.getLoginId());
        ncReq.setIsNcViewOnly(false);
        ncReq.setSecurityGroups(userInfo.getSecurityGroups());
        ncReq.setSiteCode(userInfo.getRestrictSupplierSite());
        ncReq.setSupplierNumber(userInfo.getRestrictSupplier());

        response.setNonconformanceDTO(nonconformanceService.getNcRecord(ncReq));

        List<Nonconform> ncNewList = new ArrayList<>();
        for (int i = 0; i < ncNew.size(); i++) {
            Nonconform nc = new Nonconform();
            copyProperties(ncNew.get(i).ncRec, nc);
            ncNewList.add(nc);
        }
        response.setCreatedNC(ncNewList);
        return response;
    }
    
    private List<NclineD> getNclineDsForLetter(List<NclineD> dlist, String letter, List<String> moveLines) {
        List<NclineD> resList = new ArrayList<>();
        for(NclineD d : dlist) {
            if(letter.equals(d.getNcLetter()) && (Objects.isNull(moveLines) || moveLines.contains(d.getNcLetter() + d.getLineNumber()))) {
                resList.add(d);
            }
        }
        return resList;
    }

    @Transactional
    public NonconformSplitLetterResponseDTO splitLetter(NonconformSplitLetterRequestDTO req) throws Exception {
        NonconformSplitLetterResponseDTO response = new NonconformSplitLetterResponseDTO();
        NonconformanceGetRequestDTO ncReq = null;
        List<Ncline> splitList = req.getSplitList();
        String busUnit = req.getBusinessUnit();
        Date curDate = dateUtils.getCurrentUTCDate();
        List<Object> toSaveList = new ArrayList<>();

        Session session = sessionFactory.getCurrentSession();

        Nonconform ncOrig = nonconformanceDAO.getNonconformance(session, req.getNcsn(), req.getBusinessUnit());

        if(ncOrig == null) {
            throw new IllegalArgumentException("NCSN Not Found");
        }

        List<NcAppr> apprList = nonconformanceDAO.getNcApprovals(session, ncOrig.getNcsn(), busUnit);
        String memoAdd = null;
        if(apprList.size() > 0) {
            memoAdd = "Previously Approved on the Split From Nonconformance (" + ncOrig.getNcnumber() + ") \n";
        }

        List<NcCustomData> cdList = nonconformanceDAO.getNcCustomData(session, ncOrig.getNcsn(), busUnit, "ncIdentification", null, 0);

        Set<String> excludeSet = PropertyHelper.getNullPropertyNamesSet(ncOrig);
        excludeSet.add("ncsn");
        excludeSet.add("ncnumber");
        excludeSet.add("ncQtyNc");
        excludeSet.add("splitFromNc");
        excludeSet.add("ncStatus");
        String[] exclude = new String[excludeSet.size()];
        exclude = excludeSet.toArray(exclude);

        String[] cdExclude = {"ncCustomDataPk", "ncsn", "ncLetter", "ncLine", "revision"};

        Nonconform nc = new Nonconform();
        copyProperties(ncOrig, nc, exclude);
        nc.setSplitFromNc(ncOrig.getNcnumber());
        nc.setNcStatus("NEW");

        long newNcsn = nonconformanceDAO.writeNonconformance(session, nc, true);

        // write aging
        agingService.saveAgingInfo("NC", newNcsn, "-", nc.getNcStatus(),
                nc.getNcWhoResp(), nc.getNcDeptResp(), nc.getNcRev(),
                null,  userInfo.getLoginId(),userInfo.getBusinessUnit());

        // copy approvals if we have any
        if(apprList.size() > 0) {
            copyApprovals(session, apprList, nc.getNcsn());
            // update NONCONFORM.APPROVAL_MTSN, prepend memoAdd
            long existMtsn = 0;
            String newText = memoAdd;
            if(nc.getApprovalMtsn() != null && nc.getApprovalMtsn() > 0) {
                // get exising
                existMtsn = nc.getApprovalMtsn();
                MemoTextIntfc mi = memosDAO.getMemoText(session, busUnit, "NC", null, existMtsn, false);
                Clob mt = mi.getMemoText();
                String t = mt.getSubString(1, (int) mt.length());
                String text = null;

                if (t.startsWith("{\\rtf1")) {
                    try( InputStream inForText = mt.getAsciiStream()) {
                        RTFEditorKit rtfParser = new RTFEditorKit();
                        Document document = rtfParser.createDefaultDocument();
                        rtfParser.read(inForText, document, 0);
                        text = document.getText(0, document.getLength());
                        newText = memoAdd + text;
                    } catch (Exception e) {
                        logger.error(e.getMessage(), e);
                        throw e;
                    }
                } else {
                    newText = memoAdd + t;
                }

            }
            long tm = memosDAO.updateMemo(session, "NC", newText, busUnit, existMtsn);
            nc.setApprovalMtsn(tm);
        }

        //copy custom data
        for(NcCustomData cd : cdList) {
            NcCustomData newCd = new NcCustomData();
            copyProperties(cd, newCd, cdExclude);
            newCd.setNcsn(nc.getNcsn());
            newCd.setRevision(1);
            nonconformanceDAO.saveNcCustomData(session, newCd);
        }

        // get NCLINE records for current nonconform
        List<Ncline> curLines = nonconformanceDAO.getNclines(session, req.getNcsn(), busUnit);
        List<NclineC> curCLines = nonconformanceDAO.getNclinesCaCo(session, req.getNcsn(), busUnit);
        List<NclineD> curDLines = nonconformanceDAO.getNclinesD(session, req.getNcsn(), busUnit, null);

        String[] lexclude = {"ncLetter", "nclinePk", "ncsn", "revision"};
        String[] lcexclude = {"ncLetter", "nclineCPk", "ncsn", "revision"};
        String[] ldexclude = {"ncLetter", "nclineDPk", "ncsn", "revision"};
        String[] mexclude = {"ncLetter", "ncDispManagerPk", "ncsn"};

        Map<String, BigDecimal> moveLetters = new HashMap<>();

        for (Ncline splitLetter : splitList) {
            String letter = splitLetter.getNcLetter().substring(0, splitLetter.getNcLetter().length() - 1);
            if (moveLetters.containsKey(letter)) {
                moveLetters.put(letter, moveLetters.get(letter).add(splitLetter.getLineQty()));
            } else {
                moveLetters.put(letter,splitLetter.getLineQty());
            }
        }

        List<String> moveLines = splitList.stream().map(Ncline::getNcLetter).sorted().collect(Collectors.toList());

        ncOrig.setNcQtyNc(req.getNewNcQuantity());
        ncOrig.setRevision(ncOrig.getRevision() +  1);
        ncOrig.setWhoModified(userInfo.getLoginId());
        ncOrig.setDateModified(curDate);
        NonconformHist ncHist = new NonconformHist();
        copyProperties(ncOrig, ncHist);
        toSaveList.add(ncHist);

        //move lines
        int idx = -1;
        BigDecimal newQty = BigDecimal.ZERO;
        for(Ncline curLine : curLines) {
            String let = curLine.getNcLetter();
            if (!moveLetters.containsKey(let)) {
                if (curLine.getLineQty().compareTo(req.getNewNcQuantity()) > 0) {
                    updateLineQuantity(curLine, toSaveList, req.getNewNcQuantity());
                }
                List<NclineD> dlineList = getNclineDsForLetter(curDLines, let, null);
                for (NclineD lineD : dlineList) {
                    if (lineD.getLineQty().compareTo(req.getNewNcQuantity()) > 0) {
                        updateLineDQuantity(lineD, toSaveList, req.getNewNcQuantity());
                    }
                }
                continue;
            }
            idx++;
            String newLetter = getLetterFromIndex(idx);
            if(moveLetters.get(let) != null && newQty.compareTo(moveLetters.get(let)) < 0) {
                newQty = moveLetters.get(let);
            }

            List<NcCustomData> lineCdList = nonconformanceDAO.getNcCustomData(session, ncOrig.getNcsn(), busUnit, "ncDiscrepancy", let, 0);

            Ncline newLine = new Ncline();
            copyProperties(curLine, newLine, lexclude);
            newLine.setNcsn(nc.getNcsn());
            newLine.setNcLetter(newLetter);
            newLine.setRevision(1);
            newLine.setSplitFromNcnumber(ncOrig.getNcnumber());
            newLine.setLineQty(moveLetters.get(let));
            nonconformanceDAO.writeNcLine(session, newLine, true);

            // copy custom data for the line
            for(NcCustomData cd : lineCdList) {
                NcCustomData newCd = new NcCustomData();
                copyProperties(cd, newCd, cdExclude);
                newCd.setNcsn(nc.getNcsn());
                newCd.setRevision(1);
                newCd.setNcLetter(newLetter);
                nonconformanceDAO.saveNcCustomData(session, newCd);
            }

            boolean deleteCurLineC = false;
            if (moveLetters.get(let).compareTo(curLine.getLineQty()) == 0) {
                deleteCurLineC = true;
                nonconformanceDAO.deleteNcline(session, curLine);
            } else if (curLine.getLineQty().compareTo(req.getNewNcQuantity()) > 0) {
                updateLineQuantity(curLine, toSaveList, req.getNewNcQuantity());
            }

            NclineC curLineC = getLetterLineC(curCLines, let);

            if(curLineC != null) {
                NclineC newLineC = new NclineC();
                copyProperties(curLineC, newLineC, lcexclude);
                newLineC.setNcsn(nc.getNcsn());
                newLineC.setNcLetter(newLetter);
                newLineC.setRevision(1);
                nonconformanceDAO.writeNcLineCaCo(session, newLineC);

                List<NcCustomData> lineCdListC = nonconformanceDAO.getNcCustomData(session, ncOrig.getNcsn(), busUnit, "ncCauseCorrectiveAction", let, 0);

                for(NcCustomData cd : lineCdListC) {
                    NcCustomData newCd = new NcCustomData();
                    copyProperties(cd, newCd, cdExclude);
                    newCd.setNcsn(nc.getNcsn());
                    newCd.setRevision(1);
                    newCd.setNcLetter(newLetter);
                    nonconformanceDAO.saveNcCustomData(session, newCd);
                }

                if (deleteCurLineC) {
                    nonconformanceDAO.deleteNclineC(session, curLineC);
                }
            }

            List<NclineD> dlineList = getNclineDsForLetter(curDLines, let, moveLines);
            long lineIdx = 0;
            for(NclineD d : dlineList) {
                lineIdx++;
                NclineD newLineD = new NclineD();
                copyProperties(d, newLineD, ldexclude);
                newLineD.setNcsn(nc.getNcsn());
                newLineD.setNcLetter(newLetter);
                newLineD.setLineNumber(lineIdx);
                newLineD.setRevision(1);
                if (d.getLineQty().compareTo(req.getNewNcQuantity()) > 0) {
                    updateLineDQuantity(d, toSaveList, req.getNewNcQuantity());
                }

                nonconformanceDAO.writeNclineD(session, newLineD);

                // Begin NC Task Plan Migration if required
                if (req.isCopyNcTaskPlan()) {
                    // Migrate NC Task Plan
                    List<NcTaskPlanHist> ncTaskPlanHistsFromDb = nonconformanceTaskDAO.getNcTaskPlanHistsFromDb(d.getBusinessUnit(), d.getNcsn(), Arrays.asList(d.getNcLetter()), new long[] { d.getLineNumber() });

                    Map<Long, Long> tpsnMap = new HashMap<>();
                    // Migrate NC Task Plan Hist for Audit Trail preservation
                    String[] ignoredHistProperties = {"ncTaskPlanHistPk", "ncsn", "ncLetter", "lineNumber", "tpsn"};
                    for (NcTaskPlanHist ntph: ncTaskPlanHistsFromDb) {
                        NcTaskPlanHist newNcTaskPlanHist = new NcTaskPlanHist();
                        BeanUtils.copyProperties(ntph, newNcTaskPlanHist, ignoredHistProperties);
                        newNcTaskPlanHist.setNcsn(nc.getNcsn());
                        newNcTaskPlanHist.setNcLetter(newLetter);
                        newNcTaskPlanHist.setLineNumber(lineIdx);

                        if(tpsnMap.get(ntph.getTpsn()) == null) {
                            ZNextId zNextIdNonconform = null;
                            zNextIdNonconform = nonconformanceTaskDAO.getNext("NC_TASK_PLAN", d.getBusinessUnit(), "TPSN");
                            tpsnMap.put(ntph.getTpsn(), zNextIdNonconform.getNextId());
                        }

                        newNcTaskPlanHist.setTpsn(tpsnMap.get(ntph.getTpsn()));

                        nonconformanceTaskDAO.saveOrUpdate(newNcTaskPlanHist);
                    }

                    List<NcTaskPlan> ncTaskPlansFromDb = nonconformanceTaskDAO.getNcTaskPlansFromDb(d.getBusinessUnit(), d.getNcsn(), Arrays.asList(d.getNcLetter()), new long[] { d.getLineNumber() });

                    String[] ignoredProperties = {"ncTaskPlanPk", "ncsn", "ncLetter", "lineNumber", "tpsn"};
                    for (NcTaskPlan ntp : ncTaskPlansFromDb) {
                        // copy properties into a new NcTaskPlan
                        NcTaskPlan newNcTaskPlan = new NcTaskPlan();
                        BeanUtils.copyProperties(ntp, newNcTaskPlan, ignoredProperties);
                        newNcTaskPlan.setNcsn(nc.getNcsn());
                        newNcTaskPlan.setNcLetter(newLetter);
                        newNcTaskPlan.setLineNumber(lineIdx);

                        if(tpsnMap.get(ntp.getTpsn()) == null) {
                            ZNextId zNextIdNonconform = null;
                            zNextIdNonconform = nonconformanceTaskDAO.getNext("NC_TASK_PLAN", d.getBusinessUnit(), "TPSN");
                            tpsnMap.put(ntp.getTpsn(), zNextIdNonconform.getNextId());
                        }

                        newNcTaskPlan.setTpsn(tpsnMap.get(ntp.getTpsn()));

                        // No need to delete old NcTaskPlan or manually create NcTaskPlanHist record as saveNcTaskPlan method handles properly
                        nonconformanceTaskDAO.saveOrUpdate(newNcTaskPlan);
                    }
                }

                List<NcCustomData> lineCdListD = nonconformanceDAO.getNcCustomData(session, ncOrig.getNcsn(), busUnit, "ncDisposition", d.getNcLetter(), d.getLineNumber());
                for(NcCustomData cd : lineCdListD) {
                    NcCustomData newCd = new NcCustomData();
                    copyProperties(cd, newCd, cdExclude);
                    newCd.setNcsn(nc.getNcsn());
                    newCd.setRevision(1);
                    newCd.setNcLetter(newLetter);
                    newCd.setNcLine(d.getLineNumber());
                    nonconformanceDAO.saveNcCustomData(session, newCd);
                }
                nonconformanceDAO.deleteNclineD(session, d);
            }

            // do NC_DISP_MANAGER TODO
            List<NcDispManager> dmgrList = nonconformanceDAO.getNcDispManagerList(session, busUnit, req.getNcsn(), let);
            for(NcDispManager oldMgr : dmgrList) {
                NcDispManager newMgr = new NcDispManager();
                copyProperties(oldMgr, newMgr, mexclude);
                newMgr.setNcsn(nc.getNcsn());
                newMgr.setNcLetter(newLetter);
                newMgr.setRevision(1L);
                newMgr.setWhoModified(userInfo.getLoginId());
                newMgr.setDateModified(curDate);
                nonconformanceDAO.writeNcDispManager(session, newMgr);
            }
        }

        nc.setNcQtyNc(newQty);
        BigDecimal partExtendedCost = BigDecimal.ZERO;
        if (nc.getNcPnCost() != null && nc.getNcQtyNc() != null) {
            partExtendedCost = nc.getNcPnCost().multiply(nc.getNcQtyNc());
        }
        nc.setPartExtendedCost(partExtendedCost);

        // all done.

        //update splitToNcnumber and description message
        if (req.isSplitFromDisposition()) {
            for (NclineD nclineD : curDLines) {
                String baseLetter = nclineD.getNcLetter().substring(0, 1);
                if (moveLetters.containsKey(baseLetter)) {
                    continue; // already deleted and moved to child NC, skip
                }
                String message = (nclineD.getDispMtsn() != null) ?
                        memoService.getMemoText(session, new MemoRequestDTO("NC", nclineD.getNcLetter(), nclineD.getDispMtsn()), req.getBusinessUnit(), false).getText() : "";
                if (!"".equals(message)) {
                    message += "<br>";
                }
                message += "This Nonconformance was split by letter at Status " + ncOrig.getNcStatus() + " into following Nonconformance:" + "<br>" + nc.getNcnumber();
                long dispMtsn = memosDAO.updateMemo(session, "NC", message, req.getBusinessUnit(), 0L);
                if (nclineD.getSplitToNcnumber() == null) {
                    nclineD.setSplitToNcnumber(nc.getNcnumber());
                } else {
                    nclineD.setSplitToNcnumber("MULTIPLE");
                }
                nclineD.setDispMtsn(dispMtsn);
                nclineD.setRevision(nclineD.getRevision() + 1);
                nonconformanceDAO.updateNclineD(session, nclineD);
            }
        } else {
            for (String moveLetter : moveLetters.keySet()) {
                Ncline ncline = nonconformanceDAO.getNcline(req.getNcsn(), moveLetter, req.getBusinessUnit());
                if (ncline != null) {
                    String comment = (ncline.getNclineMtsn() != null) ?
                            memoService.getMemoText(session, new MemoRequestDTO("NC", moveLetter, ncline.getNclineMtsn()), req.getBusinessUnit(), false).getText() : "";
                    if (!"".equals(comment)) {
                        comment += "<br>";
                    }
                    comment += "This Nonconformance was split by letter at Status " + ncOrig.getNcStatus() + " into following Nonconformance:" + "<br>" + nc.getNcnumber();
                    long mtsn = memosDAO.updateMemo(session, "NC", comment, req.getBusinessUnit(), 0L);
                    if (ncline.getSplitToNcnumber() == null) {
                        ncline.setSplitToNcnumber(nc.getNcnumber());
                    } else {
                        ncline.setSplitToNcnumber("MULTIPLE");
                    }
                    ncline.setNclineMtsn(mtsn);
                    ncline.setRevision(ncline.getRevision() + 1);
                    nonconformanceDAO.writeNcLine(session, ncline, false);
                }
            }
        }

        nonconformanceDAO.saveOrUpdateObjects(toSaveList);
        session.flush();
        NcReverseRequestDTO reverseRequest = new NcReverseRequestDTO();
        reverseRequest.setNcsn(ncOrig.getNcsn());
        reverseRequest.setNewNcStatus("NEW");
        reverseRequest.setBusinessUnit(ncOrig.getBusinessUnit());
        reverseRequest.setLoginId(userInfo.getLoginId());
        nonconformanceService.reverseNc(reverseRequest, session);

        ncReq = new NonconformanceGetRequestDTO();
        ncReq.setNcsn(nc.getNcsn());
        ncReq.setncnumber(nc.getNcnumber());
        ncReq.setBusinessUnit(nc.getBusinessUnit());
        ncReq.setLoginId(userInfo.getLoginId());
        ncReq.setIsNcViewOnly(false);
        ncReq.setSecurityGroups(userInfo.getSecurityGroups());
        ncReq.setSiteCode(userInfo.getRestrictSupplierSite());
        ncReq.setSupplierNumber(userInfo.getRestrictSupplier());

        NonconformanceDTO nonconformanceDTO = nonconformanceService.getNcRecord(ncReq);
        partExtendedCost = BigDecimal.ZERO;
        if (nonconformanceDTO.getNcPnCost() != null && nonconformanceDTO.getNcQtyNc() != null) {
            partExtendedCost = nonconformanceDTO.getNcPnCost().multiply(nonconformanceDTO.getNcQtyNc());
        }
        nonconformanceDTO.setPartExtendedCost(partExtendedCost);
        response.setNonconformanceDTO(nonconformanceDTO);
        response.setCreatedNC(nc);
        return response;
    }

    public String getDiscripancyText(String comment, List<HoldStructure> ncNew, Nonconform ncOrig) {
        if (!"".equals(comment)) {
            comment += "<br>";
        }

        if (ncOrig.getNcSerials().equals("T")) {
            comment += "This Nonconformance was split by Serial Numbers at Status " + ncOrig.getNcStatus() + " into following Nonconformance:" + "<br>";
            for (int i = 0; i < ncNew.size(); i++) {
                comment += ncNew.get(i).ncRec.getNcnumber();
                if (i != ncNew.size() - 1) {
                    comment += "/";
                }
            }
        } else {
            comment += "<br>" + "This Nonconformance was split by Lot/Date/Heat/Trace Code at Status " + ncOrig.getNcStatus() + " into following Nonconformance:" + "<br>";
            for (int i = 0; i < ncNew.size(); i++) {
                comment += ncNew.get(i).ncRec.getNcnumber();
                if (i != ncNew.size() - 1) {
                    comment += "/";
                }
            }
        }
        return comment;
    }

    private void updateLineQuantity(Ncline curLine, List<Object> toSaveList, BigDecimal newNcQuantity) {
        NclineHist lineHist = new NclineHist();
        curLine.setLineQty(newNcQuantity);
        curLine.setDefectQty(newNcQuantity);
        curLine.setRevision(curLine.getRevision() + 1);
        copyProperties(curLine, lineHist);
        toSaveList.add(lineHist);
    }

    private void updateLineDQuantity(NclineD curDLine, List<Object> toSaveList, BigDecimal newNcQuantity) {
        NclineDHist lineHist = new NclineDHist();
        curDLine.setLineQty(newNcQuantity);
        curDLine.setRevision(curDLine.getRevision() + 1);
        copyProperties(curDLine, lineHist);
        toSaveList.add(lineHist);
    }
}
