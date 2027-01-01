import { Link } from "react-router-dom";
import ContentContainer from "../components/ContentContainer";
import Button from "../components/Button";

const Home = () => {
  return (
    <header className="relative w-full h-screen bg-[url(https://img.magnific.com/premium-photo/blogging-concept-web-blog-social-media-information-network-snugly_31965-595886.jpg?semt=ais_hybrid&w=740&q=80)] bg-no-repeat bg-cover bg-center overflow-hidden">
      <div className="absolute h-full w-full top-0 left-0 z-10 bg-black/80"></div>

      <ContentContainer
        className={
          "absolute left-0 top-0 h-full flex items-center justify-center flex-col gap-10 z-80"
        }
      >
        <div className="max-w-3xl space-y-4">
          <h1 className="text-5xl text-white font-bold">
            Where great ideas find their voice
          </h1>
          <p className="text-white text-lg text-center">
            A distraction-free space to write, publish, and share stories that
            matter—built for thinkers, creators, and curious minds.
          </p>
        </div>
        <Link to={"add-post"}>
          <Button>Add Post</Button>
        </Link>
      </ContentContainer>
    </header>
  );
};

export default Home;
