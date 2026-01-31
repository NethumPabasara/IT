const { test, expect } = require('@playwright/test');

const scenarios = [
  { id: 'Pos_Fun_0001', input: 'mama bus eka enakQQ balan innavaa', expected: 'මම bus එක එනකං බලන් ඉන්නවා' },
  { id: 'Pos_Fun_0002', input: 'mama class giyaa, namuth lecturer aavee naehae. mama badaginnen hitapu nisaa kaeema kanna giyaa. ee kadee kaeema nam hari rasayi. kaeema kaalaa ivara velaa athurupasa vidhiyata mama kaeemata gaththee ice-cream.', expected: 'මම class ගියා, නමුත් lecturer ආවේ නැහැ. මම බඩගින්නෙන් හිටපු නිසා කෑම කන්න ගියා. ඒ කඩේ කෑම නම් හරි රසයි. කෑම කාලා ඉවර වෙලා අතුරුපස විදියට මම කෑමට ගත්තේ ice-cream.' },
  { id: 'Pos_Fun_0003', input: 'mata paadam karanna oona, eeth methana sadhdhee vaedi nisaa vaeda karanna hithennee naee. machaQQ puluvan nam ubee head-set eka dhenavadha mata poddakata?', expected: 'මට පාඩම් කරන්න ඕන, ඒත් මෙතන සද්දේ වැඩි නිසා වැඩ කරන්න හිතෙන්නේ නෑ. මචං පුලුවන් නම් උබේ head-සෙට් එක දෙනවද මට පොඩ්ඩකට?' },
  { id: 'Pos_Fun_0004', input: 'mama pansal yanavaa.', expected: 'මම පන්සල් යනවා.' },
  { id: 'Pos_Fun_0005', input: 'kaeema kaeevothin bada pireyi.', expected: 'කෑම කෑවොතින් බඩ පිරෙයි.' },
  { id: 'Pos_Fun_0006', input: 'oya vidhiyata paadam karalaa exam paas venna puluvandha?', expected: 'ඔය විදියට පාඩම් කරලා exam පාස් වෙන්න පුලුවන්ද?' },
  { id: 'Pos_Fun_0007', input: 'kaee gahana eka vahaama navaththanna.', expected: 'කෑ ගහන එක වහාම නවත්තන්න.' },
  { id: 'Pos_Fun_0008', input: 'oyaata pavarapu raajakaariya oyaa hariyata iShta karalaa thiyenavaa. mata eeka gaena aeththatama sathutuyi.', expected: 'ඔයාට පවරපු රාජකාරිය ඔයා හරියට ඉෂ්ට කරලා තියෙනවා. මට ඒක ගැන ඇත්තටම සතුටුයි.' },
  { id: 'Pos_Fun_0009', input: 'Sry machaQQ. Mata eeka oyaata karalaa dhenna vennee naehae. mata eeka gaena aeththatama kaNagaatuyi. namuth mata karanna dheyak naehae. samaaveyaQQ. api meekata vikalpayak hoyanna try ekak dhemu, haebaeyi oyaatath unandhuvak thiyenna oona, mata vitharak neveyi haridha? ehema novunoth meeka kohethma ivarayak karanna vennee naehae. aeththatama apita meeka ivarayak karanna thava podima podi dhavas kihipayak vitharayi thiyennee. ee kaale aethulatha oya vidhiyata hitiyoth nam meeka karanna laebennee naehae.',
    expected: 'ස්‍රය් මචං. මට ඒක ඔයාට කරලා දෙන්න වෙන්නේ නැහැ. මට ඒක ගැන ඇත්තටම කණගාටුයි. නමුත් මට කරන්න දෙයක් නැහැ. සමාවෙයං. අපි මේකට විකල්පයක් හොයන්න try එකක් දෙමු, හැබැයි ඔයාටත් උනන්දුවක් තියෙන්න ඕන, මට විතරක් නෙවෙයි හරිද? එහෙම නොවුනොත් මේක කොහෙත්ම ඉවරයක් කරන්න වෙන්නේ නැහැ. ඇත්තටම අපිට මේක ඉවරයක් කරන්න තව පොඩිම පොඩි දවස් කිහිපයක් විතරයි තියෙන්නේ. ඒ කාලෙ ඇතුලත ඔය විදියට හිටියොත් නම් මේක කරන්න ලැබෙන්නේ නැහැ.'
  },
  { id: 'Pos_Fun_0010', input: 'oba siyalu dhenaata suba raathriyak veevaa yaeyi mama praarThanaa karanavaa.', expected: 'ඔබ සියලු දෙනාට සුබ රාත්‍රියක් වේවා යැයි මම ප්‍රාර්ථනා කරනවා.' },
  { id: 'Pos_Fun_0011', input: 'machaQQ mee letter eka ara kellata dhiillaa enna puluvandha ubata?', expected: 'මචං මේ letter එක අර කෙල්ලට දීල්ලා එන්න පුලුවන්ද උබට?' },
  { id: 'Pos_Fun_0012', input: 'mama oyaava ee gamana ekkaQQ yannam.', expected: 'මම ඔයාව ඒ ගමන එක්කං යන්නම්.' },
  { id: 'Pos_Fun_0013', input: 'karadhara karanavaa nam samaavenna, namuth mata meeka mee velavedhi nokiya baehae. namuth api meeka theerum ganna oona.', expected: 'කරදර කරනවා නම් සමාවෙන්න, නමුත් මට මේක මේ වෙලවෙදි නොකිය බැහැ. නමුත් අපි මේක තේරුම් ගන්න ඕන.' },
  { id: 'Pos_Fun_0014', input: 'mee bath eka kaapaQQ.', expected: 'මේ බත් එක කාපං.' },
  { id: 'Pos_Fun_0015', input: 'ela kolloo!! supirii!! NIC eka hadhaa gaththaa kiyannee uba dhaen loku minihek.', expected: 'එල කොල්ලෝ!! සුපිරී!! NIC එක හදා ගත්තා කියන්නේ උබ දැන් ලොකු මිනිහෙක්.' },
  { id: 'Pos_Fun_0016', input: 'adha nam hoDHAtama paayanavaa. vahina paatakvath naee appaa.', expected: 'අද නම් හොඳටම පායනවා. වහින පාටක්වත් නෑ අප්පා.' },
  { id: 'Pos_Fun_0017', input: 'kaeema kanna. nokaa inna epaa. api ekka tharahaa unaa kiyalaa kaeema ekka tharahaa venna epaa.', expected: 'කෑම කන්න. නොකා ඉන්න එපා. අපි එක්ක තරහා උනා කියලා කෑම එක්ක තරහා වෙන්න එපා.' },
  { id: 'Pos_Fun_0018', input: 'api pansalyadhdhimalkadaagenayanna amathaka unaa.', expected: 'අපි පන්සල්යද්දිමල්කඩාගෙනයන්න අමතක උනා.' },
  { id: 'Pos_Fun_0019', input: 'ov ov baQQ kii paarak kiyannadha?', expected: 'ඔව් ඔව් බං කී පාරක් කියන්නද?' },
  { id: 'Pos_Fun_0020', input: 'milk ml 500 thiyenavaa. bonavadha? patta rasayi.', expected: 'milk ml 500 තියෙනවා. බොනවද? පට්ට රසයි.' },
  { id: 'Pos_Fun_0021', input: 'apita lec eka 08.30 AM. ivara vennee 12.30 PM.', expected: 'අපිට ලෙc එක 08.30 AM. ඉවර වෙන්නේ 12.30 PM.' },
  { id: 'Pos_Fun_0022', input: 'event eka thiyennee 2026-05-21. tikat price eka RS.6500.00. Oyaa enavadha?', expected: 'event එක තියෙන්නේ 2026-05-21. ටිකට් price එක RS.6500.00. ඔයා එනවද?' },
  { id: 'Pos_Fun_0023', input: 'shrii    laQQkaava        yanu sundharathvayen anuuna alaQQkaara rataki.', expected: 'ශ්‍රී    ලංකාව        යනු සුන්දරත්වයෙන් අනූන අලංකාර රටකි.' },
  { id: 'Pos_Fun_0024', input: 'shrii laQQkaava yanu indhiyan saagarayee pihiti kudaa rataki. meya indhiyan saagarayee muthu aetaya lesa namkara aeththee vishaaalathvayen kudaa nisaath mehi aethi alaQQkaara bava nisaathya. paLaath navayakin haa dhisthrikka visi pahakin samanvith vana mema dhivayina sampath bahula rataki.', expected: 'ශ්‍රී ලංකාව යනු ඉන්දියන් සාගරයේ පිහිටි කුඩා රටකි. මෙය ඉන්දියන් සාගරයේ මුතු ඇටය ලෙස නම්කර ඇත්තේ විශාඅලත්වයෙන් කුඩා නිසාත් මෙහි ඇති අලංකාර බව නිසාත්ය. පළාත් නවයකින් හා දිස්ත්‍රික්ක විසි පහකින් සමන්විත් වන මෙම දිවයින සම්පත් බහුල රටකි.' },

  { id: 'Neg_Fun_0001', input: 'oya enavaanam mama balan innavaa namuth vaessa nisaa enna epa', expected: 'ඔයා එනවානම් මම බලන් ඉන්නවා නමුත් වැස්ස නිසා එන්න එපා' },
  { id: 'Neg_Fun_0002', input: 'Rs. 5343', expected: 'රු. 5343' },
  { id: 'Neg_Fun_0003', input: 'oyaage NIC Card eka mata balanna dhenna puluvandha?', expected: 'ඔයාගෙ NIC කාඩ් එක මට බලන්න දෙන්න පුලුවන්ද?' },
  { id: 'Neg_Fun_0004', input: 'mama kaempas ekata yanavaa.  oyath enavaa nam enna maath ekka.', expected: 'මම කැම්පස් එකට යනවා. ඔයත් එනවා නම් එන්න මාත් එක්ක.' },
  { id: 'Neg_Fun_0005', input: 'puthee "amma" kiyala kiyanna.', expected: 'පුතේ "අම්මා" කියල කියන්න.' },
  { id: 'Neg_Fun_0006', input: '50%k vadiyen gevanna venavaa, oyaa meeka miladhii gaththoth.', expected: '50%ක් වැඩියෙන් ගෙවන්න වෙනවා, ඔයා මේක මිලදී ගත්තොත්.' },
  { id: 'Neg_Fun_0007', input: 'siraavata?? prashNayakda?? mokadhdha venna oona kiyalaa kiyapan', expected: 'සිරාවට?? ප්‍රශ්ණයක්ද?? මොකද්ද වෙන්න ඕන කියලා කියපන්' },
  { id: 'Neg_Fun_0008', input: 'athiithayee paashaana samBhanDha vishaala nirmaana raashiyak shrii lankaavee viya.', expected: 'අතීතයේ පාෂාන සම්භන්ධ විශාල නිර්මාණ රාශියක් ශ්‍රී ලංකාවේ විය.' },
  { id: 'Neg_Fun_0009', input: 'zoom meeting ekk organize   karoth oyaatath sahaBhagi venna puluvanda?', expected: 'zoom meeting එකක් organize කරොත් ඔයාටත් සහභගි වෙන්න පුලුවන්ද?' },
  { id: 'Neg_Fun_0010', input: 'thnx machoo haridha? meeka nam velaave hatiyata maarama vatinava.', expected: 'thnx මචෝ හරිද? මේක නම් වෙලාවේ හැටියට මාරම වටිනවා.' }


];

test.describe('Singlish Translation Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/', {
      waitUntil: 'load',
      timeout: 60000
    });
  });

  for (const data of scenarios) {
    test(`Testing ${data.id}`, async ({ page }) => {
      const inputField = page.getByPlaceholder('Input Your Singlish Text Here.');

      const outputField = page
        .locator('.card')
        .filter({ hasText: 'Sinhala' })
        .locator('div.whitespace-pre-wrap');

      await inputField.fill('');
      await page.keyboard.type(data.input, { delay: 30 });

      await expect(outputField).not.toBeEmpty({ timeout: 10000 });

      const actualText = (await outputField.innerText()).trim();
      console.log(`Test ID: ${data.id}`, actualText);

      expect(actualText).toBe(data.expected);
    });
  }

  test('Pos_UI_0001 - Output updates when input text changes', async ({ page }) => {
  const inputField = page.getByPlaceholder('Input Your Singlish Text Here.');
  const outputField = page
    .locator('.card')
    .filter({ hasText: 'Sinhala' })
    .locator('div.whitespace-pre-wrap');

  await inputField.fill('mama pansal yanavaa');
  const firstOutput = await outputField.innerText();

  await inputField.fill('mama gedara yanavaa');

  await expect(outputField).not.toHaveText(firstOutput, { timeout: 10000 });
});

test('Neg_UI_0001 - No output when input is empty', async ({ page }) => {
  const inputField = page.getByPlaceholder('Input Your Singlish Text Here.');
  const outputField = page
    .locator('.card')
    .filter({ hasText: 'Sinhala' })
    .locator('div.whitespace-pre-wrap');

  await inputField.fill('');

  await expect(outputField).toBeEmpty({ timeout: 5000 });
});


});
