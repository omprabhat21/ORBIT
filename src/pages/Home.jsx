import Layout from '../components/layout/Layout';
import CategoryTabs from '../components/feed/CategoryTabs';
import Feed from '../components/feed/Feed';

export default function Home() {
  return (
    <Layout>
      <CategoryTabs />
      <Feed />
    </Layout>
  );
}
