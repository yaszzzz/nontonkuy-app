import Link from "next/link";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2>Admin Nontonkuy</h2>
      <ul>
        <li>
          <Link href="/pages/Dashboard">Film</Link>
        </li>
        <li>
          <Link href="/pages/Schedule">Schedule</Link>
        </li>
        <li>
          <Link href="/pages/theater">Theater</Link>
        </li>
        <li>
          <Link href="/pages/Promo">Promo</Link>
        </li>
        <li>
          <details className="mb-2">
            <summary className=" p-4 rounded-lg cursor-pointer shadow mb-4">
              <span className="">List Editing</span>
            </summary>
            <ul className="ml-8 space-y-4">
              <li>
                <details className="mb-2">
                  <Link
                    href="/list-edit/film=edit"
                    className=" p-3 rounded-lg cursor-pointer shadow"
                  >
                    <span className="font-semibold">FILM LIST EDIT</span>
                  </Link>
                  <Link
                    href="/list-edit/schedule=edit"
                    className=" p-3 rounded-lg cursor-pointer shadow"
                  >
                    <span className="font-semibold">SCHEDULE LIST EDIT</span>
                  </Link>
                  <Link
                    href="/list-edit/theater=edit"
                    className=" p-3 rounded-lg cursor-pointer shadow"
                  >
                    <span className="font-semibold">THEATER LIST EDIT</span>
                  </Link>
                  <Link
                    href="/list-edit/promo=edit"
                    className=" p-3 rounded-lg cursor-pointer shadow"
                  >
                    <span className="font-semibold">PROMO LIST EDIT</span>
                  </Link>
                </details>
              </li>
            </ul>
          </details>
        </li>
      </ul>
    </div>
  );
}
