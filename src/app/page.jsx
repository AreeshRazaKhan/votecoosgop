import { readFileSync } from 'node:fs'
import { join } from 'node:path'

import VoterGuide from '@/components/voter-guide/voter-guide'

import './voter-guide.css'

const COMPONENT_DIR = join(process.cwd(), 'src', 'components', 'voter-guide')
const html = readFileSync(join(COMPONENT_DIR, 'voter-guide-body.html'), 'utf8')
const script = readFileSync(join(COMPONENT_DIR, 'voter-guide-script.js'), 'utf8')

export const metadata = {
  title: '2026 Voter Guide · Coos County Republicans',
  description:
    "An independent voter's guide for the May 2026 Republican Primary in Coos County, Oregon. " +
    "Twenty-five questions, three Republican candidates, one ballot — compiled in the candidates' own words.",
  openGraph: {
    title: '2026 Voter Guide · Coos County Republicans',
    description:
      'Where Coos County candidates stand. Twenty-five questions, three Republicans, one ballot.',
    type: 'article',
  },
}

const Home = () => <VoterGuide html={html} script={script} />

export default Home
