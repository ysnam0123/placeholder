import GoButtons from '../components/GoButtons';
import NavButton from '../components/navButton';

export default function page() {
  const postId = 1;
  return (
    <>
      <NavButton href="/">홈버튼</NavButton>
      <NavButton href={`/blog/posts/${postId}`}>블로그 글보기</NavButton>
      <NavButton href={`/blog/posts/1?tab=comments`}>
        1번 글 댓글 보기
      </NavButton>
      <NavButton href={{ pathname: '/blog/posts/2', query: { tab: 'info' } }}>
        2번 글 정보
      </NavButton>
      <nav className="flex gap-4">
        <NavButton href="/">홈</NavButton>
        <NavButton href="/about">소개</NavButton>
        <NavButton href="/navigation">내비게이션</NavButton>
      </nav>

      <GoButtons />
    </>
  );
}
