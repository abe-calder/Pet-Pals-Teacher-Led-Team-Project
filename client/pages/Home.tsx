import PageTitle from '@/components/PageTitle'
import Carousel from '@/components/Carousel'

// This is the starter Home page component
// This will be fully implemented in Feature 2
function Home() {
  return (
    <>
      <PageTitle title="PetPals Home" />
      <div className="container mx-auto p-4">
        <div className="text-center my-8">
          <h2 className="text-2xl font-bold mb-4">Welcome to PetPals</h2>
          <p className="text-gray-600 mb-8">
            Discover and connect with amazing pets from around the community.
          </p>
        </div>
        <Carousel />
        <h3 className="lg:hidden text-center my-8">swipe</h3>
      </div>
    </>
  )
}

export default Home
