import { db } from '@/db';
import { analyses } from '@/db/schema';

async function main() {
    const sampleAnalyses = [
        {
            userId: 2,
            type: 'text',
            inputContent: 'COVID-19 vaccines contain microchips for government tracking',
            title: 'COVID-19 Vaccine Microchip Conspiracy',
            verdict: 'disputed',
            confidence: 0.92,
            content: 'This claim has been thoroughly investigated and debunked by multiple fact-checking organizations and health authorities worldwide. There is no evidence of microchips in any COVID-19 vaccine. The ingredients of all approved vaccines are publicly documented and do not include any tracking technology.',
            keyFindings: [
                'No evidence of microchips in vaccines',
                'Claims traced to conspiracy websites',
                'Vaccine ingredients publicly documented',
                'Multiple fact-checks debunked claims'
            ],
            recommendation: 'This is a widely debunked conspiracy theory with no scientific basis',
            metadata: {
                analyzedAt: new Date('2024-01-15').toISOString(),
                method: 'text_analysis'
            },
            status: 'approved',
            adminNotes: null,
            createdAt: new Date('2024-01-15').toISOString(),
            updatedAt: new Date('2024-01-15').toISOString(),
        },
        {
            userId: 2,
            type: 'url',
            inputContent: 'https://climate.nasa.gov/record-temperatures-2023',
            title: 'Climate Change Record Temperatures 2023',
            verdict: 'verified',
            confidence: 0.88,
            content: 'NASA and NOAA data confirms that 2023 saw record-breaking global temperatures. Multiple independent scientific organizations have verified these findings using different measurement methods, all reaching consistent conclusions.',
            keyFindings: [
                'Data from NASA and NOAA confirms records',
                'Multiple independent measurements agree',
                'Scientific consensus supports findings',
                'Published in peer-reviewed journals',
                'Global temperature data consistent'
            ],
            recommendation: 'Information verified through authoritative scientific sources',
            metadata: {
                analyzedAt: new Date('2024-01-20').toISOString(),
                method: 'url_analysis'
            },
            status: 'approved',
            adminNotes: null,
            createdAt: new Date('2024-01-20').toISOString(),
            updatedAt: new Date('2024-01-20').toISOString(),
        },
        {
            userId: 3,
            type: 'text',
            inputContent: 'The 1969 moon landing was filmed in a Hollywood studio',
            title: 'Moon Landing Hoax Theory',
            verdict: 'disputed',
            confidence: 0.95,
            content: 'The Apollo 11 moon landing has been verified through extensive evidence including physical samples, independent tracking by other nations, and scientific analysis of photographs and videos. This conspiracy theory has been thoroughly debunked by experts across multiple fields.',
            keyFindings: [
                'Overwhelming evidence supports moon landings',
                'Third-party verification from multiple countries',
                'Physical samples returned from moon',
                'Photos and videos scientifically analyzed',
                'Conspiracy theories thoroughly debunked',
                'Independent tracking of missions'
            ],
            recommendation: 'Thoroughly debunked conspiracy theory contradicted by extensive evidence',
            metadata: {
                analyzedAt: new Date('2024-01-22').toISOString(),
                method: 'text_analysis'
            },
            status: 'approved',
            adminNotes: null,
            createdAt: new Date('2024-01-22').toISOString(),
            updatedAt: new Date('2024-01-22').toISOString(),
        },
        {
            userId: 2,
            type: 'url',
            inputContent: 'https://fda.gov/alzheimers-drug-approval-2023',
            title: 'New Alzheimer\'s Drug FDA Approval',
            verdict: 'verified',
            confidence: 0.85,
            content: 'The FDA has officially approved a new Alzheimer\'s treatment following successful clinical trials. The approval is based on rigorous testing and peer-reviewed research published in leading medical journals.',
            keyFindings: [
                'Official FDA announcement confirmed',
                'Clinical trial data publicly available',
                'Peer-reviewed study results',
                'Expert medical consensus'
            ],
            recommendation: 'Information verified through official FDA sources and medical research',
            metadata: {
                analyzedAt: new Date('2024-01-25').toISOString(),
                method: 'url_analysis'
            },
            status: 'approved',
            adminNotes: null,
            createdAt: new Date('2024-01-25').toISOString(),
            updatedAt: new Date('2024-01-25').toISOString(),
        },
        {
            userId: null,
            type: 'text',
            inputContent: '5G cell towers are causing health problems and spreading diseases',
            title: '5G Towers Cause Health Issues',
            verdict: 'disputed',
            confidence: 0.89,
            content: 'Extensive research by health organizations worldwide, including the WHO, has found no evidence linking 5G technology to health problems. The radio frequencies used are within safe guidelines and have been thoroughly tested.',
            keyFindings: [
                'WHO states no health risks from 5G',
                'Multiple scientific studies found no evidence',
                'Claims not supported by physics',
                'Health authorities worldwide confirm safety',
                'Conspiracy theories widespread on social media'
            ],
            recommendation: 'Scientific consensus confirms 5G technology safety within guidelines',
            metadata: {
                analyzedAt: new Date('2024-01-28').toISOString(),
                method: 'text_analysis'
            },
            status: 'pending',
            adminNotes: null,
            createdAt: new Date('2024-01-28').toISOString(),
            updatedAt: new Date('2024-01-28').toISOString(),
        },
        {
            userId: 3,
            type: 'url',
            inputContent: 'https://archaeology.org/egypt-discovery-2024',
            title: 'Recent Archaeological Discovery in Egypt',
            verdict: 'mixed',
            confidence: 0.65,
            content: 'An archaeological team has reported finding new artifacts in Egypt. While the initial reports come from credible institutions and photographs have been authenticated, some details are still under peer review and additional verification is needed before full confirmation.',
            keyFindings: [
                'Initial reports from credible institutions',
                'Some details still under peer review',
                'Photos authenticated',
                'Additional verification needed'
            ],
            recommendation: 'Preliminary findings credible but awaiting full academic verification',
            metadata: {
                analyzedAt: new Date('2024-02-01').toISOString(),
                method: 'url_analysis'
            },
            status: 'pending',
            adminNotes: null,
            createdAt: new Date('2024-02-01').toISOString(),
            updatedAt: new Date('2024-02-01').toISOString(),
        },
        {
            userId: 2,
            type: 'text',
            inputContent: 'Widespread election fraud in the 2024 elections',
            title: 'Election Fraud Claims 2024',
            verdict: 'disputed',
            confidence: 0.91,
            content: 'Claims of widespread election fraud have been thoroughly investigated by election officials, courts, and independent observers. Multiple audits have confirmed the accuracy of results, and court cases have been dismissed due to lack of evidence.',
            keyFindings: [
                'No evidence found by election officials',
                'Multiple audits confirmed accuracy',
                'Court cases dismissed for lack of evidence',
                'Bipartisan election observers verified results',
                'Claims traced to unreliable sources',
                'Fact-checkers debunked major claims',
                'Security measures validated'
            ],
            recommendation: 'Claims thoroughly investigated and found to be without merit',
            metadata: {
                analyzedAt: new Date('2024-02-05').toISOString(),
                method: 'text_analysis'
            },
            status: 'approved',
            adminNotes: null,
            createdAt: new Date('2024-02-05').toISOString(),
            updatedAt: new Date('2024-02-05').toISOString(),
        },
        {
            userId: null,
            type: 'url',
            inputContent: 'https://nature.com/ai-cancer-detection-2024',
            title: 'AI Breakthrough in Cancer Detection',
            verdict: 'verified',
            confidence: 0.82,
            content: 'A new AI system for cancer detection has been published in a peer-reviewed journal with impressive results. The research comes from a reputable institution and has undergone independent validation with clinical trial data available for review.',
            keyFindings: [
                'Published in peer-reviewed journal',
                'Independent validation performed',
                'Research from reputable institution',
                'Clinical trial data available',
                'Expert endorsements'
            ],
            recommendation: 'Credible scientific breakthrough with solid research backing',
            metadata: {
                analyzedAt: new Date('2024-02-08').toISOString(),
                method: 'url_analysis'
            },
            status: 'pending',
            adminNotes: null,
            createdAt: new Date('2024-02-08').toISOString(),
            updatedAt: new Date('2024-02-08').toISOString(),
        },
        {
            userId: 3,
            type: 'image',
            inputContent: 'base64_encoded_flat_earth_diagram_data...',
            title: 'Flat Earth Evidence Compilation',
            verdict: 'disputed',
            confidence: 0.97,
            content: 'The flat earth theory contradicts centuries of scientific observation and all available evidence. Satellite imagery, GPS technology, space travel, and basic physics all prove the Earth is spherical. These claims are easily disproven through multiple methods.',
            keyFindings: [
                'Contradicts all scientific evidence',
                'Satellite imagery proves spherical earth',
                'Physics principles violated',
                'Centuries of scientific observation',
                'GPS and space travel impossible with flat earth',
                'Claims easily disproven'
            ],
            recommendation: 'Completely debunked theory contradicting established science',
            metadata: {
                analyzedAt: new Date('2024-02-10').toISOString(),
                method: 'image_analysis'
            },
            status: 'rejected',
            adminNotes: 'Clearly disproven conspiracy theory',
            createdAt: new Date('2024-02-10').toISOString(),
            updatedAt: new Date('2024-02-10').toISOString(),
        },
        {
            userId: 2,
            type: 'url',
            inputContent: 'https://oceanexploration.org/new-species-2024',
            title: 'Deep Sea Species Discovery',
            verdict: 'unverified',
            confidence: 0.58,
            content: 'A research expedition has reported discovering new deep sea species. While the expedition report is preliminary and the source is credible, the species are still awaiting formal scientific classification and the data is incomplete.',
            keyFindings: [
                'Preliminary expedition report',
                'Awaiting scientific classification',
                'Source credible but data incomplete'
            ],
            recommendation: 'Interesting finding that requires additional scientific documentation',
            metadata: {
                analyzedAt: new Date('2024-02-12').toISOString(),
                method: 'url_analysis'
            },
            status: 'pending',
            adminNotes: null,
            createdAt: new Date('2024-02-12').toISOString(),
            updatedAt: new Date('2024-02-12').toISOString(),
        },
        {
            userId: 2,
            type: 'url',
            inputContent: 'https://iea.org/renewable-energy-cost-parity-2024',
            title: 'Renewable Energy Cost Parity Report',
            verdict: 'verified',
            confidence: 0.86,
            content: 'The International Energy Agency has released a comprehensive report showing renewable energy reaching cost parity with fossil fuels in many markets. The report includes data from multiple countries and has been validated by industry experts.',
            keyFindings: [
                'Report from International Energy Agency',
                'Data from multiple countries',
                'Industry experts validate findings',
                'Economic analysis peer-reviewed',
                'Trends consistent with other reports'
            ],
            recommendation: 'Authoritative report from credible international organization',
            metadata: {
                analyzedAt: new Date('2024-02-15').toISOString(),
                method: 'url_analysis'
            },
            status: 'approved',
            adminNotes: null,
            createdAt: new Date('2024-02-15').toISOString(),
            updatedAt: new Date('2024-02-15').toISOString(),
        },
        {
            userId: null,
            type: 'text',
            inputContent: 'Celebrity X has died in a tragic accident',
            title: 'Celebrity Death Hoax Circulation',
            verdict: 'disputed',
            confidence: 0.94,
            content: 'This is a confirmed hoax. The celebrity in question is alive and well, as confirmed by their official social media accounts. The rumor originated from a fake news website known for spreading similar hoaxes in the past.',
            keyFindings: [
                'Celebrity\'s official accounts confirm alive',
                'No credible news sources reporting',
                'Originated from fake news site',
                'Similar hoaxes circulated previously'
            ],
            recommendation: 'Confirmed hoax, celebrity is alive and well',
            metadata: {
                analyzedAt: new Date('2024-02-18').toISOString(),
                method: 'text_analysis'
            },
            status: 'approved',
            adminNotes: null,
            createdAt: new Date('2024-02-18').toISOString(),
            updatedAt: new Date('2024-02-18').toISOString(),
        }
    ];

    await db.insert(analyses).values(sampleAnalyses);
    
    console.log('✅ Analyses seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});